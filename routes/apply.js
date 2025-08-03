const express = require('express');
const router = express.Router();
const Application = require('../models/Application');

router.post('/', async (req, res) => {
  try {
    const newApp = new Application(req.body);
    await newApp.save();
    res.status(201).json({ message: '✅ Application submitted successfully' });
  } catch (error) {
    console.error('❌ Submission error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
