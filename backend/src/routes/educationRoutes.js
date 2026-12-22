const express = require('express');
const { body } = require('express-validator');
const {
  getEducation,
  createEducation,
  updateEducation,
  deleteEducation,
} = require('../controllers/educationController');
const { protectAdmin } = require('../middleware/auth');
const { validateRequest } = require('../middleware/validate');

const router = express.Router();

router.get('/', getEducation);

router.post(
  '/',
  protectAdmin,
  [
    body('degree').trim().notEmpty().withMessage('Degree is required.'),
    body('institution').trim().notEmpty().withMessage('Institution is required.'),
    body('startDate').trim().notEmpty().withMessage('Start date is required.'),
    body('endDate').trim().notEmpty().withMessage('End date is required.'),
  ],
  validateRequest,
  createEducation
);

router.put('/:id', protectAdmin, updateEducation);
router.delete('/:id', protectAdmin, deleteEducation);

module.exports = router;
