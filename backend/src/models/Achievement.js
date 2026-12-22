const mongoose = require('mongoose');

const achievementSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Achievement title is required'],
      trim: true,
      maxlength: 160,
    },
    issuer: {
      type: String,
      trim: true,
      maxlength: 140,
      default: '',
    },
    date: {
      type: String,
      trim: true,
      default: '',
    },
    category: {
      type: String,
      enum: ['Award', 'Hackathon', 'Publication', 'Academic', 'Community', 'Competition'],
      default: 'Award',
    },
    description: {
      type: String,
      trim: true,
      maxlength: 600,
      default: '',
    },
    highlightStat: {
      type: String,
      trim: true,
      default: '',
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Achievement', achievementSchema);
