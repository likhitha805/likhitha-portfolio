const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      maxlength: 200,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    shortDescription: {
      type: String,
      required: [true, 'Short description is required'],
      trim: true,
      maxlength: 400,
    },
    fullDescription: {
      type: String,
      required: [true, 'Detailed description is required'],
      trim: true,
      maxlength: 6000,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      default: 'AI & ML',
    },
    status: {
      type: String,
      enum: ['Completed', 'Research', 'In Progress'],
      default: 'Completed',
    },
    year: {
      type: String,
      trim: true,
      default: '2025',
    },
    techStack: {
      type: [String],
      default: [],
    },
    image: {
      type: String,
      trim: true,
      default: '',
    },
    githubUrl: {
      type: String,
      trim: true,
      default: '',
    },
    demoUrl: {
      type: String,
      trim: true,
      default: '',
    },
    highlights: {
      type: [String],
      default: [],
    },
    architecture: {
      type: String,
      trim: true,
      default: '',
    },
    metrics: [
      {
        label: { type: String, trim: true, required: true },
        value: { type: String, trim: true, required: true },
      },
    ],
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

projectSchema.index({ order: 1, createdAt: -1 });

module.exports = mongoose.model('Project', projectSchema);
