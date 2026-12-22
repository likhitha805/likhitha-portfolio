const Skill = require('../models/Skill');
const asyncHandler = require('../utils/asyncHandler');
const { ApiError } = require('../middleware/errorHandler');

const getSkills = asyncHandler(async (req, res) => {
  const skills = await Skill.find().sort({ category: 1, order: 1, name: 1 }).lean();
  res.json({ success: true, count: skills.length, data: skills });
});

const createSkill = asyncHandler(async (req, res) => {
  const { name, category, proficiency, order } = req.body;
  const skillData = {
    name,
    category,
    order: Number(order) || 0,
  };
  if (
    (typeof proficiency === 'number' || typeof proficiency === 'string') &&
    proficiency !== ''
  ) {
    skillData.proficiency = Number(proficiency);
  }

  const skill = await Skill.create(skillData);
  res.status(201).json({ success: true, message: 'Skill added successfully.', data: skill });
});

const updateSkill = asyncHandler(async (req, res) => {
  const updates = {
    $set: {
      ...(req.body.name !== undefined ? { name: req.body.name } : {}),
      ...(req.body.category !== undefined ? { category: req.body.category } : {}),
      ...(req.body.order !== undefined ? { order: Number(req.body.order) || 0 } : {}),
    },
  };
  if (
    req.body.proficiency === null ||
    req.body.proficiency === '' ||
    req.body.proficiency === false
  ) {
    updates.$unset = { proficiency: 1 };
  } else if (req.body.proficiency !== undefined) {
    updates.$set.proficiency = Number(req.body.proficiency);
  }

  const skill = await Skill.findByIdAndUpdate(
    req.params.id,
    updates,
    { new: true, runValidators: true }
  );
  if (!skill) throw new ApiError(404, 'Skill not found.');
  res.json({ success: true, message: 'Skill updated successfully.', data: skill });
});

const deleteSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findByIdAndDelete(req.params.id);
  if (!skill) throw new ApiError(404, 'Skill not found.');
  res.json({ success: true, message: 'Skill deleted successfully.' });
});

module.exports = { getSkills, createSkill, updateSkill, deleteSkill };
