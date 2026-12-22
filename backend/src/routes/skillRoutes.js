const express = require('express');
const { body } = require('express-validator');
const {
  getSkills,
  createSkill,
  updateSkill,
  deleteSkill,
} = require('../controllers/skillController');
const { protectAdmin } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validate');

const router = express.Router();

router.get('/', getSkills);

router.post(
  '/',
  protectAdmin,
  [
    body('name').trim().notEmpty().withMessage('Skill name is required.'),
    body('category').trim().notEmpty().withMessage('Category is required.'),
    body('proficiency')
      .optional({ checkFalsy: true })
      .isInt({ min: 0, max: 100 })
      .withMessage('Proficiency must be between 0 and 100.'),
  ],
  validateRequest,
  createSkill
);

router.put(
  '/:id',
  protectAdmin,
  [
    body('proficiency')
      .optional({ checkFalsy: true })
      .isInt({ min: 0, max: 100 })
      .withMessage('Proficiency must be between 0 and 100.'),
  ],
  validateRequest,
  updateSkill
);

router.delete('/:id', protectAdmin, deleteSkill);

module.exports = router;
