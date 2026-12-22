const Education = require('../models/Education');
const asyncHandler = require('../utils/asyncHandler');
const { ApiError } = require('../middleware/errorHandler');
const { sanitizeStringList } = require('../utils/sanitize');

const getEducation = asyncHandler(async (req, res) => {
  const items = await Education.find().sort({ order: 1, createdAt: -1 }).lean();
  res.json({ success: true, count: items.length, data: items });
});

const createEducation = asyncHandler(async (req, res) => {
  const item = await Education.create({
    degree: req.body.degree,
    field: req.body.field || '',
    institution: req.body.institution,
    location: req.body.location || '',
    startDate: req.body.startDate,
    endDate: req.body.endDate,
    gpa: req.body.gpa || '',
    coursework: sanitizeStringList(req.body.coursework),
    highlights: sanitizeStringList(req.body.highlights),
    order: Number(req.body.order) || 0,
  });
  res.status(201).json({ success: true, message: 'Education added successfully.', data: item });
});

const updateEducation = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  if (payload.coursework !== undefined) payload.coursework = sanitizeStringList(payload.coursework);
  if (payload.highlights !== undefined) payload.highlights = sanitizeStringList(payload.highlights);
  if (payload.order !== undefined) payload.order = Number(payload.order) || 0;

  const item = await Education.findByIdAndUpdate(
    req.params.id,
    { $set: payload },
    { new: true, runValidators: true }
  );
  if (!item) throw new ApiError(404, 'Education entry not found.');
  res.json({ success: true, message: 'Education updated successfully.', data: item });
});

const deleteEducation = asyncHandler(async (req, res) => {
  const item = await Education.findByIdAndDelete(req.params.id);
  if (!item) throw new ApiError(404, 'Education entry not found.');
  res.json({ success: true, message: 'Education deleted successfully.' });
});

module.exports = { getEducation, createEducation, updateEducation, deleteEducation };
