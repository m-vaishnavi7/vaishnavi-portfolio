// routes/contactRoutes.js
const express = require('express');
const nodemailer = require('nodemailer');
const router = express.Router();

router.post('/', async (req, res) => {
  console.log('📨 Received contact payload:', req.body);

  const { name, email, message } = req.body;

  const transporter = nodemailer.createTransport({
    host:   process.env.SMTP_HOST,
    port:   Number(process.env.SMTP_PORT),
    secure: true,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  try {
    await transporter.sendMail({
      from:    email,
      to:      process.env.SMTP_USER,
      subject: `New Contact Message from ${name}`,
      text:    message
    });
    res.status(200).json({ message: 'Message sent successfully!' });
  } catch (err) {
    console.error('❌ Email sending failed:', err);
    // send the error message in dev so we can see it in the browser/network tab
    res.status(500).json({ message: 'Failed to send message.', error: err.message });
  }
});

module.exports = router;
