const mongoose = require('mongoose');

const educationSchema = new mongoose.Schema(
  {
    degree: {
      type: String,
      required: [true, 'Degree is required'],
      trim: true,
      maxlength: 140,
    },
    field: {
      type: String,
      trim: true,
      maxlength: 140,
      default: '',
    },
    institution: {
      type: String,
      required: [true, 'Institution is required'],
      trim: true,
      maxlength: 180,
    },
    location: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    startDate: {
      type: String,
      required: true,
      trim: true,
    },
    endDate: {
      type: String,
      required: true,
      trim: true,
    },
    gpa: {
      type: String,
      trim: true,
      default: '',
    },
    coursework: {
      type: [String],
      default: [],
    },
    highlights: {
      type: [String],
      default: [],
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Education', educationSchema);
