const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

const memProfiles = {};

let User;
try { User = require('../models/User'); } catch(e) { User = null; }

// Save/Update Profile
router.post('/profile', authMiddleware, async (req, res) => {
  try {
    const { name, age, gender, address, city, state, pincode, mobile, communicationType, preferredLanguage, role } = req.body;
    if (!name || !mobile) return res.status(400).json({ message: 'Name and mobile are required' });

    const profileData = { name, age, gender, address, city, state, pincode, mobile, communicationType, preferredLanguage, role };

    if (User && User.db && User.db.readyState === 1) {
      const user = await User.findByIdAndUpdate(req.user.id, { profile: profileData, isProfileComplete: true }, { new: true });
      return res.json({ message: 'Profile saved', user });
    } else {
      memProfiles[req.user.id] = profileData;
      return res.json({ message: 'Profile saved', profile: profileData });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get Profile
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    if (User && User.db && User.db.readyState === 1) {
      const user = await User.findById(req.user.id).select('-password');
      return res.json(user);
    } else {
      return res.json({ profile: memProfiles[req.user.id] || {} });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
