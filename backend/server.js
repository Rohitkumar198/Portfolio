

require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const Contact = require('./models/Contact');

const app = express();

// =========================
// CORS CONFIGURATION
// =========================

const allowedOrigins = [
  'http://localhost:5173',
  'https://portfolio.vercel.app',
  'https://portfolio-git-main.vercel.app'
];

app.use(cors({
  origin: allowedOrigins
}));

app.use(express.json({ limit: '20kb' }));

// =========================
// HEALTH CHECK
// =========================

app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Portfolio API is running'
  });
});

// =========================
// CONTACT FORM API
// =========================

app.post('/api/contact', async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      phone = '',
      message
    } = req.body || {};

    if (
      !firstName?.trim() ||
      !lastName?.trim() ||
      !email?.trim() ||
      !message?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields.'
      });
    }

    await connectDB();

    const contact = await Contact.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim()
    });

    return res.status(201).json({
      success: true,
      message: 'Message saved successfully.',
      id: contact._id
    });

  } catch (error) {
    console.error('Contact submission failed:', error.message);

    return res.status(500).json({
      success: false,
      message: 'Unable to save your message right now.'
    });
  }
});

// =========================
// SERVER
// =========================

const PORT = process.env.PORT || 8080;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Portfolio API running on port ${PORT}`);
  });
}

module.exports = app;
