require('dotenv').config();

// Force Google DNS to resolve MongoDB Atlas SRV records
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const contactRoute = require('./routes/contact');
const { verifyMailer } = require('./mailer');


const app = express();
const PORT = process.env.PORT || 5000;

// Build CORS whitelist from comma-separated CLIENT_ORIGIN env var
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

console.log('✅ CORS allowed origins:', allowedOrigins);

// Middleware
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (Postman, curl, server-to-server)
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      console.warn(`❌ CORS blocked request from: ${origin}`);
      return callback(new Error(`CORS policy: origin ${origin} is not allowed`));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    credentials: true,
  })
);
app.use(express.json());

// Routes
app.use('/api/contact', contactRoute);

// Health check — also shows DB status
app.get('/api/health', (req, res) => {
  const dbState = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  res.json({
    status: 'ok',
    message: 'Portfolio API is running 🚀',
    database: dbState[mongoose.connection.readyState] || 'unknown',
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Start server immediately (don't wait for DB)
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  verifyMailer(); // Check Gmail SMTP config on startup regardless of DB state
});

// Connect to MongoDB Atlas with retry options
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      family: 4, // Force IPv4 (avoids IPv6 DNS issues)
    });
    console.log('✅ MongoDB Atlas connected successfully');
  } catch (err) {
    console.error('❌ MongoDB connection failed:', err.message);
    console.log('⚠️  Server is running but contact form submissions will not be saved.');
    console.log('   Check your Atlas network access: https://cloud.mongodb.com/');
  }
};

connectDB();
