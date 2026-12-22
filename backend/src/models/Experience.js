const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema(
  {
    role: {
      type: String,
      required: [true, 'Role title is required'],
      trim: true,
      maxlength: 140,
    },
    organization: {
      type: String,
      required: [true, 'Organization name is required'],
      trim: true,
      maxlength: 160,
    },
    type: {
      type: String,
      enum: ['Internship', 'Research', 'Leadership', 'Freelance', 'Full-Time', 'Part-Time'],
      default: 'Internship',
    },
    location: {
      type: String,
      trim: true,
      default: '',
    },
    startDate: {
      type: String,
      required: true,
      trim: true,
    },
    endDate: {
      type: String,
      trim: true,
      default: '',
    },
    isCurrent: {
      type: Boolean,
      default: false,
    },
    summary: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
    highlights: {
      type: [String],
      default: [],
    },
    technologies: {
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

module.exports = mongoose.model('Experience', experienceSchema);
