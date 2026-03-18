const express = require('express');
const auth = require('../middleware/auth');
const User = require('../models/User');

const router = express.Router();

router.get('/users', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Forbidden' });

  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch {
    res.status(500).send('Server error');
  }
});

module.exports = router;
