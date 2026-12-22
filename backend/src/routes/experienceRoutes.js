const express = require('express');
const { body } = require('express-validator');
const {
  getExperience,
  createExperience,
  updateExperience,
  deleteExperience,
} = require('../controllers/experienceController');
const { protectAdmin } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validate');

const router = express.Router();

router.get('/', getExperience);

router.post(
  '/',
  protectAdmin,
  [
    body('role').trim().notEmpty().withMessage('Role is required.'),
    body('organization').trim().notEmpty().withMessage('Organization is required.'),
    body('startDate').trim().notEmpty().withMessage('Start date is required.'),
    body('summary').trim().notEmpty().withMessage('Summary is required.'),
  ],
  validateRequest,
  createExperience
);

router.put('/:id', protectAdmin, updateExperience);
router.delete('/:id', protectAdmin, deleteExperience);

module.exports = router;
