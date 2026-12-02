const path = require('path');
const express = require('express');
const { sendToSupport } = require('./support');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, '..', 'public'), { extensions: ['html'] }));

app.post('/contact', (req, res) => {
  console.log('📥 /contact hit! Elapsed ms:', Date.now() - Number(req.body.formLoadTime), 'Body:', req.body); // <-- Temporary debug log
  const name = typeof req.body.name === 'string' ? req.body.name.trim() : '';
  const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
  const message = typeof req.body.message === 'string' ? req.body.message.trim() : '';

  const formLoadTime = Number(req.body.formLoadTime);

  if (
    (typeof req.body.dupe === 'string' && req.body.dupe.trim() !== '') ||
    !Number.isFinite(formLoadTime) ||
    formLoadTime <= 0 ||
    Date.now() - formLoadTime < 3000
  ) {
    return res.json({ ok: true });
  }

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: 'Please fill in your name, email and message.' });
  }
  console.log('✅ Passed bot checks — calling sendToSupport:', { name, email, message });
  sendToSupport({ name, email, message });
  res.json({ ok: true });
});


app.listen(PORT, () => {
  console.log(`Calico Media site running at http://localhost:${PORT}`);
});
