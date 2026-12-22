const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'primary_profile',
      unique: true,
    },
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    displayName: { type: String, trim: true, maxlength: 60 },
    headline: { type: String, required: true, trim: true, maxlength: 160 },
    tagline: { type: String, trim: true, maxlength: 400 },
    role: { type: String, trim: true, maxlength: 120 },
    shortBio: { type: String, trim: true, maxlength: 400 },
    bio: { type: String, trim: true, maxlength: 4000 },
    location: { type: String, trim: true, maxlength: 120 },
    email: { type: String, trim: true, lowercase: true, maxlength: 140 },
    phone: { type: String, trim: true, maxlength: 40 },
    availability: { type: String, trim: true, maxlength: 140 },
    isAvailable: { type: Boolean, default: true },
    profileImage: { type: String, trim: true, default: '' },
    typingPhrases: {
      type: [String],
      default: ['AI & ML Enthusiast', 'Deep Learning Builder', 'Full-Stack Engineer'],
    },
    focusAreas: {
      type: [String],
      default: [],
    },
    stats: [
      {
        label: { type: String, trim: true, required: true },
        value: { type: String, trim: true, required: true },
      },
    ],
    socials: {
      github: { type: String, trim: true, default: '' },
      linkedin: { type: String, trim: true, default: '' },
      twitter: { type: String, trim: true, default: '' },
      kaggle: { type: String, trim: true, default: '' },
      scholar: { type: String, trim: true, default: '' },
      email: { type: String, trim: true, default: '' },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', profileSchema);
