// api/contact.js
import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).end('Method Not Allowed');
  }

  const { name, email, message } = req.body;

  // 1) Configure your SMTP transport (use env vars!)
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,      // e.g. 'smtp.gmail.com'
    port: Number(process.env.SMTP_PORT), // e.g. 465
    secure: true,                     // true for port 465
    auth: {
      user: process.env.SMTP_USER,    // your email address
      pass: process.env.SMTP_PASS     // your email password or app password
    }
  });

  // 2) Compose and send the email
  try {
    await transporter.sendMail({
      from:    email,
      to:      process.env.SMTP_USER,          // send to yourself
      subject: `New Contact Message from ${name}`,
      text:    message
    });
    return res.status(200).json({ message: 'Message sent successfully!' });
  } catch (err) {
    console.error('Mail error:', err);
    return res.status(500).json({ error: 'Failed to send email.' });
  }
}
