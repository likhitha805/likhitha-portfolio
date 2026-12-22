const Certification = require('../models/Certification');
const asyncHandler = require('../utils/asyncHandler');
const { ApiError } = require('../middleware/errorHandler');
const { sanitizeStringList, sanitizeHttpUrl } = require('../utils/sanitize');

const getCertifications = asyncHandler(async (req, res) => {
  const items = await Certification.find().sort({ order: 1, createdAt: -1 }).lean();
  res.json({ success: true, count: items.length, data: items });
});

const createCertification = asyncHandler(async (req, res) => {
  const item = await Certification.create({
    title: req.body.title,
    issuer: req.body.issuer,
    issueDate: req.body.issueDate,
    credentialId: req.body.credentialId || '',
    credentialUrl: sanitizeHttpUrl(req.body.credentialUrl),
    description: req.body.description || '',
    skills: sanitizeStringList(req.body.skills),
    order: Number(req.body.order) || 0,
  });
  res.status(201).json({ success: true, message: 'Certification added successfully.', data: item });
});

const updateCertification = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  if (payload.credentialUrl !== undefined) payload.credentialUrl = sanitizeHttpUrl(payload.credentialUrl);
  if (payload.skills !== undefined) payload.skills = sanitizeStringList(payload.skills);
  if (payload.order !== undefined) payload.order = Number(payload.order) || 0;

  const item = await Certification.findByIdAndUpdate(
    req.params.id,
    { $set: payload },
    { new: true, runValidators: true }
  );
  if (!item) throw new ApiError(404, 'Certification not found.');
  res.json({ success: true, message: 'Certification updated successfully.', data: item });
});

const deleteCertification = asyncHandler(async (req, res) => {
  const item = await Certification.findByIdAndDelete(req.params.id);
  if (!item) throw new ApiError(404, 'Certification not found.');
  res.json({ success: true, message: 'Certification deleted successfully.' });
});

module.exports = {
  getCertifications,
  createCertification,
  updateCertification,
  deleteCertification,
};
