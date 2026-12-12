const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Contact = require('../models/Contact');
const { sendContactEmail } = require('../mailer');

// POST /api/contact
router.post('/', async (req, res) => {
  try {
    const name = req.body.name?.trim();
    const email = req.body.email?.trim();
    const subject = req.body.subject?.trim();
    const message = req.body.message?.trim();

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required.',
      });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    let dbSaved = false;
    let emailSent = false;
    let emailError = null;

    // 1) Save to MongoDB only if connected (avoid 10s Mongoose buffer timeout when DB is down)
    if (mongoose.connection.readyState === 1) {
      try {
        const contact = new Contact({ name, email, subject, message });
        await contact.save();
        dbSaved = true;
        console.log(`📥 Contact saved to DB: ${name} <${email}>`);
      } catch (dbErr) {
        if (dbErr.name === 'ValidationError') {
          const messages = Object.values(dbErr.errors).map((e) => e.message);
          return res.status(400).json({ success: false, message: messages.join('. ') });
        }
        console.error('⚠️  DB save failed:', dbErr.message);
      }
    } else {
      console.warn('⚠️  MongoDB disconnected — skipping DB save and sending email directly');
    }

    // 2) Send email via Nodemailer
    try {
      await sendContactEmail({ name, email, subject, message });
      emailSent = true;
      console.log(`📧 Email sent successfully to ${process.env.CONTACT_RECEIVER || process.env.GMAIL_USER}`);
    } catch (err) {
      emailError = err.message;
      console.error('⚠️  Email sending failed:', err.message);
    }

    if (!dbSaved && !emailSent) {
      return res.status(503).json({
        success: false,
        message:
          emailError?.includes('not configured') || emailError?.includes('Username and Password')
            ? 'Email service is not configured yet. Please email me directly at mkabilan2878@gmail.com.'
            : 'Unable to deliver your message right now. Please try again or email me directly at mkabilan2878@gmail.com.',
      });
    }

    res.status(201).json({
      success: true,
      message: "Message sent successfully! I'll get back to you within 24–48 hours. 🚀",
      delivered: { dbSaved, emailSent },
    });
  } catch (error) {
    console.error('❌ Contact form error:', error);
    res.status(500).json({
      success: false,
      message: 'Something went wrong. Please try again or email me directly at mkabilan2878@gmail.com',
    });
  }
});

// GET /api/contact — admin view of all submissions
router.get('/', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({ success: false, message: 'Database not connected' });
    }
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json({ success: true, count: contacts.length, data: contacts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
