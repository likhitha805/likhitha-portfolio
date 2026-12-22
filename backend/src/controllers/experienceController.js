const Experience = require('../models/Experience');
const asyncHandler = require('../utils/asyncHandler');
const { ApiError } = require('../middleware/errorHandler');
const { sanitizeStringList } = require('../utils/sanitize');

const getExperience = asyncHandler(async (req, res) => {
  const items = await Experience.find().sort({ order: 1, createdAt: -1 }).lean();
  res.json({ success: true, count: items.length, data: items });
});

const createExperience = asyncHandler(async (req, res) => {
  const item = await Experience.create({
    role: req.body.role,
    organization: req.body.organization,
    type: req.body.type || 'Internship',
    location: req.body.location || '',
    startDate: req.body.startDate,
    endDate: req.body.isCurrent ? '' : req.body.endDate || '',
    isCurrent: Boolean(req.body.isCurrent),
    summary: req.body.summary,
    highlights: sanitizeStringList(req.body.highlights),
    technologies: sanitizeStringList(req.body.technologies),
    order: Number(req.body.order) || 0,
  });
  res.status(201).json({ success: true, message: 'Experience added successfully.', data: item });
});

const updateExperience = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  if (payload.highlights !== undefined) payload.highlights = sanitizeStringList(payload.highlights);
  if (payload.technologies !== undefined) payload.technologies = sanitizeStringList(payload.technologies);
  if (payload.order !== undefined) payload.order = Number(payload.order) || 0;

  const item = await Experience.findByIdAndUpdate(
    req.params.id,
    { $set: payload },
    { new: true, runValidators: true }
  );
  if (!item) throw new ApiError(404, 'Experience entry not found.');
  res.json({ success: true, message: 'Experience updated successfully.', data: item });
});

const deleteExperience = asyncHandler(async (req, res) => {
  const item = await Experience.findByIdAndDelete(req.params.id);
  if (!item) throw new ApiError(404, 'Experience entry not found.');
  res.json({ success: true, message: 'Experience deleted successfully.' });
});

module.exports = { getExperience, createExperience, updateExperience, deleteExperience };
