const express = require('express');
const { Resend } = require('resend');
const app = express();

app.use(express.json());

const resend = new Resend(process.env.RESEND_API_KEY || 're_PLACEHOLDER');

app.get('/', (req, res) => {
  res.send('Email Service Ready! ✉️');
});

app.post('/send', async (req, res) => {
  try {
    const { to } = req.body;
    const { data, error } = await resend.emails.send({
      from: 'Test <onboarding@resend.dev>',
      to: to || 'your-email@gmail.com',
      subject: 'Hello from Railway!',
      text: 'This is a test email for practice.'
    });

    if (error) return res.status(400).json({ error });
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log('Server running...');
});