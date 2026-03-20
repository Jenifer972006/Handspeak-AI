const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');

const memPatients = [];

let Patient;
try { Patient = require('../models/Patient'); } catch(e) { Patient = null; }

// Add patient
router.post('/', authMiddleware, async (req, res) => {
  try {
    if (Patient && Patient.db && Patient.db.readyState === 1) {
      const patient = await Patient.create({ ...req.body, userId: req.user.id });
      return res.status(201).json({ message: 'Patient registered', patient });
    } else {
      const patient = { ...req.body, id: Date.now().toString(), patientId: 'HS' + Date.now().toString().slice(-6), userId: req.user.id, createdAt: new Date() };
      memPatients.push(patient);
      return res.status(201).json({ message: 'Patient registered', patient });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all patients
router.get('/', authMiddleware, async (req, res) => {
  try {
    if (Patient && Patient.db && Patient.db.readyState === 1) {
      const patients = await Patient.find().sort({ createdAt: -1 });
      return res.json({ patients, total: patients.length });
    } else {
      return res.json({ patients: memPatients, total: memPatients.length });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single patient
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    if (Patient && Patient.db && Patient.db.readyState === 1) {
      const patient = await Patient.findById(req.params.id);
      if (!patient) return res.status(404).json({ message: 'Patient not found' });
      return res.json(patient);
    } else {
      const patient = memPatients.find(p => p.id === req.params.id);
      if (!patient) return res.status(404).json({ message: 'Patient not found' });
      return res.json(patient);
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update patient
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    if (Patient && Patient.db && Patient.db.readyState === 1) {
      const patient = await Patient.findByIdAndUpdate(req.params.id, req.body, { new: true });
      return res.json({ message: 'Patient updated', patient });
    } else {
      const idx = memPatients.findIndex(p => p.id === req.params.id);
      if (idx === -1) return res.status(404).json({ message: 'Not found' });
      memPatients[idx] = { ...memPatients[idx], ...req.body };
      return res.json({ message: 'Patient updated', patient: memPatients[idx] });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete patient
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    if (Patient && Patient.db && Patient.db.readyState === 1) {
      await Patient.findByIdAndDelete(req.params.id);
      return res.json({ message: 'Patient deleted' });
    } else {
      const idx = memPatients.findIndex(p => p.id === req.params.id);
      if (idx > -1) memPatients.splice(idx, 1);
      return res.json({ message: 'Patient deleted' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
