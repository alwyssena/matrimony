const express = require('express');

const router = express.Router();

router.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Home Page' });
});

router.post('/data', (req, res) => {
  const { message } = req.body;
  console.log(req.body);
  res.json({ message: `You sent: ${message}` });
});

module.exports = router;