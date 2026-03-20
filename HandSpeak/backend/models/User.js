const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 6 },
  isProfileComplete: { type: Boolean, default: false },
  profile: {
    name: String,
    age: Number,
    gender: String,
    address: String,
    city: String,
    state: String,
    pincode: String,
    mobile: String,
    communicationType: { type: String, enum: ['hearing_impaired', 'visually_impaired', 'both', 'normal'], default: 'normal' },
    preferredLanguage: { type: String, default: 'en' },
    role: { type: String, enum: ['patient', 'doctor', 'nurse', 'family', 'student', 'other'], default: 'other' }
  },
  createdAt: { type: Date, default: Date.now }
});

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
