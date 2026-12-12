const nodemailer = require('nodemailer');

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const isMailerConfigured = () => {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  return Boolean(user && pass && pass !== 'your_gmail_app_password_here');
};

// Create reusable transporter using Gmail SMTP
const createTransporter = () => {
  if (!isMailerConfigured()) {
    throw new Error('Gmail SMTP is not configured. Set GMAIL_USER and GMAIL_APP_PASSWORD in server/.env');
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD, // Gmail App Password (not regular login password)
    },
  });
};

/**
 * Send contact form email notification to portfolio owner and auto-reply to sender
 * @param {Object} data - { name, email, subject, message }
 */
const sendContactEmail = async ({ name, email, subject, message }) => {
  const transporter = createTransporter();

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br>');
  const safeSummary = escapeHtml(message.substring(0, 120));

  // Email to portfolio owner
  const ownerMailOptions = {
    from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
    to: process.env.CONTACT_RECEIVER || process.env.GMAIL_USER,
    replyTo: email,
    subject: `New Portfolio Contact: ${subject}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; background: #f0f4f8; margin: 0; padding: 20px; }
            .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
            .header { background: linear-gradient(135deg, #6366f1, #a855f7); padding: 30px; text-align: center; }
            .header h1 { color: white; margin: 0; font-size: 22px; }
            .header p { color: rgba(255,255,255,0.85); margin: 8px 0 0; font-size: 14px; }
            .body { padding: 32px; }
            .field { margin-bottom: 20px; }
            .field label { display: block; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #6366f1; margin-bottom: 6px; }
            .field p { margin: 0; color: #1e293b; font-size: 15px; line-height: 1.6; background: #f8fafc; padding: 12px 16px; border-radius: 8px; border-left: 3px solid #6366f1; }
            .message-box { white-space: pre-wrap; }
            .footer { background: #f8fafc; padding: 20px 32px; text-align: center; border-top: 1px solid #e2e8f0; }
            .footer p { color: #94a3b8; font-size: 12px; margin: 0; }
            .badge { display: inline-block; background: #6366f1; color: white; font-size: 11px; padding: 4px 10px; border-radius: 20px; margin-bottom: 16px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>New Message Received</h1>
              <p>Someone reached out via your portfolio contact form</p>
            </div>
            <div class="body">
              <div class="badge">Portfolio Contact Form</div>
              <div class="field">
                <label>From</label>
                <p>${safeName}</p>
              </div>
              <div class="field">
                <label>Email</label>
                <p><a href="mailto:${safeEmail}" style="color:#6366f1;">${safeEmail}</a></p>
              </div>
              <div class="field">
                <label>Subject</label>
                <p>${safeSubject}</p>
              </div>
              <div class="field">
                <label>Message</label>
                <p class="message-box">${safeMessage}</p>
              </div>
            </div>
            <div class="footer">
              <p>Received on ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>
              <p style="margin-top:6px;">Reply directly to this email to respond to ${safeName}</p>
            </div>
          </div>
        </body>
      </html>
    `,
  };

  // Auto-reply email to the sender
  const senderMailOptions = {
    from: `"Kabilan M | Portfolio" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: `Thanks for reaching out, ${name}!`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; background: #f0f4f8; margin: 0; padding: 20px; }
            .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
            .header { background: linear-gradient(135deg, #6366f1, #a855f7); padding: 30px; text-align: center; }
            .header h1 { color: white; margin: 0; font-size: 22px; }
            .body { padding: 32px; color: #334155; line-height: 1.7; }
            .highlight { background: #f1f5ff; border-left: 3px solid #6366f1; padding: 14px 18px; border-radius: 8px; margin: 20px 0; font-size: 14px; color: #475569; }
            .footer { background: #f8fafc; padding: 20px 32px; text-align: center; border-top: 1px solid #e2e8f0; }
            .footer p { color: #94a3b8; font-size: 12px; margin: 0; }
            .btn { display: inline-block; background: linear-gradient(135deg, #6366f1, #a855f7); color: white; text-decoration: none; padding: 12px 28px; border-radius: 8px; font-weight: 600; margin-top: 16px; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Message Received!</h1>
            </div>
            <div class="body">
              <p>Hi <strong>${safeName}</strong>,</p>
              <p>Thank you for getting in touch! I've received your message and will get back to you as soon as possible — typically within <strong>24–48 hours</strong>.</p>
              <div class="highlight">
                <strong>Your message summary:</strong><br/>
                <strong>Subject:</strong> ${safeSubject}<br/>
                <strong>Message:</strong> ${safeSummary}${message.length > 120 ? '...' : ''}
              </div>
              <p>In the meantime, feel free to explore my work or connect with me on LinkedIn.</p>
              <a href="https://www.linkedin.com/in/kabilan-m-a81bab300" class="btn">Connect on LinkedIn</a>
              <p style="margin-top:24px;">Best regards,<br/><strong>M Kabilan</strong><br/>Data Science | Machine Learning | Data Analytics</p>
            </div>
            <div class="footer">
              <p>This is an automated reply. Please do not reply to this email.</p>
            </div>
          </div>
        </body>
      </html>
    `,
  };

  await transporter.sendMail(ownerMailOptions);
  await transporter.sendMail(senderMailOptions);
};

/**
 * Verify the SMTP transporter is working
 */
const verifyMailer = async () => {
  try {
    const transporter = createTransporter();
    await transporter.verify();
    console.log('✅ Gmail SMTP ready — emails will be sent');
  } catch (err) {
    console.warn('⚠️  Gmail SMTP not configured:', err.message);
    console.warn('   Add GMAIL_USER and a valid GMAIL_APP_PASSWORD to server/.env');
  }
};

module.exports = { sendContactEmail, verifyMailer, isMailerConfigured };
