const Achievement = require('../models/Achievement');
const asyncHandler = require('../utils/asyncHandler');
const { ApiError } = require('../middleware/errorHandler');

const getAchievements = asyncHandler(async (req, res) => {
  const items = await Achievement.find().sort({ order: 1, createdAt: -1 }).lean();
  res.json({ success: true, count: items.length, data: items });
});

const createAchievement = asyncHandler(async (req, res) => {
  const item = await Achievement.create({
    title: req.body.title,
    issuer: req.body.issuer || '',
    date: req.body.date || '',
    category: req.body.category || 'Award',
    description: req.body.description || '',
    highlightStat: req.body.highlightStat || '',
    order: Number(req.body.order) || 0,
  });
  res.status(201).json({ success: true, message: 'Achievement added successfully.', data: item });
});

const updateAchievement = asyncHandler(async (req, res) => {
  const item = await Achievement.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    { new: true, runValidators: true }
  );
  if (!item) throw new ApiError(404, 'Achievement not found.');
  res.json({ success: true, message: 'Achievement updated successfully.', data: item });
});

const deleteAchievement = asyncHandler(async (req, res) => {
  const item = await Achievement.findByIdAndDelete(req.params.id);
  if (!item) throw new ApiError(404, 'Achievement not found.');
  res.json({ success: true, message: 'Achievement deleted successfully.' });
});

module.exports = {
  getAchievements,
  createAchievement,
  updateAchievement,
  deleteAchievement,
};
