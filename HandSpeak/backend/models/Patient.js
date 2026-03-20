const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  patientId: { type: String, unique: true },
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'] },
  bloodGroup: String,
  mobile: { type: String, required: true },
  email: String,
  address: String,
  city: String,
  state: String,
  pincode: String,
  emergencyContact: {
    name: String,
    relation: String,
    mobile: String
  },
  medicalHistory: [{
    condition: String,
    diagnosedDate: Date,
    medication: String,
    notes: String
  }],
  communicationType: { type: String, enum: ['hearing_impaired', 'visually_impaired', 'both', 'normal'], default: 'normal' },
  preferredLanguage: { type: String, default: 'en' },
  admissionDate: { type: Date, default: Date.now },
  ward: String,
  doctorAssigned: String,
  status: { type: String, enum: ['active', 'discharged', 'critical'], default: 'active' },
  createdAt: { type: Date, default: Date.now }
});

patientSchema.pre('save', function(next) {
  if (!this.patientId) {
    this.patientId = 'HS' + Date.now().toString().slice(-6);
  }
  next();
});

module.exports = mongoose.model('Patient', patientSchema);
