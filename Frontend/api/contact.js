import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const connectDB = require('../backend/config/db.js');
const Contact = require('../backend/models/Contact.js');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, message: 'Method not allowed.' });
  }

  try {
    const body = req.body || {};
    const { firstName, lastName, email, phone = '', message } = body;
    if (![firstName, lastName, email, message].every((value) => typeof value === 'string' && value.trim())) {
      return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
    }
    if (firstName.length > 60 || lastName.length > 60 || email.length > 254 || typeof phone !== 'string' || phone.length > 30 || message.length > 5000) {
      return res.status(400).json({ success: false, message: 'One or more fields exceed the allowed length.' });
    }

    await connectDB();
    const contact = await Contact.create({ firstName, lastName, email, phone, message });
    return res.status(201).json({ success: true, message: 'Message saved successfully.', id: contact._id });
  } catch (error) {
    console.error('Contact API error:', error.message);
    return res.status(500).json({ success: false, message: 'Unable to save your message right now.' });
  }
}
