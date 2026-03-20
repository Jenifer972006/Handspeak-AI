const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// In-memory fallback store
const memUsers = [];

let User;
try {
  User = require('../models/User');
} catch(e) { User = null; }

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET || 'handspeak_secret', { expiresIn: '7d' });

// REGISTER
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

    if (User && User.db && User.db.readyState === 1) {
      const exists = await User.findOne({ email });
      if (exists) return res.status(400).json({ message: 'User already exists' });
      const user = await User.create({ email, password });
      const token = signToken(user._id);
      return res.status(201).json({ token, userId: user._id, message: 'Registered successfully' });
    } else {
      // In-memory fallback
      if (memUsers.find(u => u.email === email)) return res.status(400).json({ message: 'User already exists' });
      const hashed = await bcrypt.hash(password, 12);
      const user = { id: Date.now().toString(), email, password: hashed, isProfileComplete: false };
      memUsers.push(user);
      const token = signToken(user.id);
      return res.status(201).json({ token, userId: user.id, message: 'Registered successfully' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// LOGIN
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

    if (User && User.db && User.db.readyState === 1) {
      const user = await User.findOne({ email });
      if (!user) return res.status(401).json({ message: 'Invalid credentials' });
      const match = await user.comparePassword(password);
      if (!match) return res.status(401).json({ message: 'Invalid credentials' });
      const token = signToken(user._id);
      return res.json({ token, userId: user._id, isProfileComplete: user.isProfileComplete, message: 'Login successful' });
    } else {
      const user = memUsers.find(u => u.email === email);
      if (!user) return res.status(401).json({ message: 'Invalid credentials' });
      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(401).json({ message: 'Invalid credentials' });
      const token = signToken(user.id);
      return res.json({ token, userId: user.id, isProfileComplete: user.isProfileComplete || false, message: 'Login successful' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
