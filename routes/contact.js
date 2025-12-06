// routes/contact.js
const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const { readDb, writeDb } = require('../db');

router.post('/', async (req, res) => {
  const { name, email, message } = req.body;

  const db = readDb();
  const newMessage = {
    id: Date.now(),
    name,
    email,
    message,
    createdAt: new Date().toISOString()
  };
  db.messages.push(newMessage);
  writeDb(db);

  try {
    if (process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS && process.env.EMAIL_TO) {
      const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: Number(process.env.EMAIL_PORT) || 587,
        secure: false,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_TO,
        subject: 'New contact form message',
        text: `From: ${name} <${email}>\n\n${message}`
      });
    }
  } catch (err) {
    console.log('Email error (ignored in project):', err.message);
  }

  res.json({ message: 'Message saved' });
});

// list messages (for admin, but no auth to keep simple)
router.get('/messages', (req, res) => {
  const db = readDb();
  res.json(db.messages);
});

module.exports = router;
