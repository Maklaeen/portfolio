const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Basic health
app.get('/', (req, res) => res.json({ status: 'ok' }));

app.post('/send', async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Missing fields' });
  }

  try {
    // Using Gmail SMTP with an app password or account credentials.
    // It's recommended to use an App Password (Gmail 2FA) or OAuth2 for production.
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: `${name} <${email}>`,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER,
      subject: `Portfolio message from ${name}`,
      text: message,
      html: `<p><strong>From:</strong> ${name} &lt;${email}&gt;</p><p>${message.replace(/\n/g, '<br>')}</p>`
    };

    await transporter.sendMail(mailOptions);
    return res.json({ message: 'Message sent successfully' });
  } catch (err) {
    console.error('send error', err);
    return res.status(500).json({ message: 'Failed to send message' });
  }
});

app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
