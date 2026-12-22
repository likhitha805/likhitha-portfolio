const express = require('express');
const { body } = require('express-validator');
const {
  getAchievements,
  createAchievement,
  updateAchievement,
  deleteAchievement,
} = require('../controllers/achievementController');
const { protectAdmin } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validate');

const router = express.Router();

router.get('/', getAchievements);

router.post(
  '/',
  protectAdmin,
  [body('title').trim().notEmpty().withMessage('Achievement title is required.')],
  validateRequest,
  createAchievement
);

router.put('/:id', protectAdmin, updateAchievement);
router.delete('/:id', protectAdmin, deleteAchievement);

module.exports = router;
