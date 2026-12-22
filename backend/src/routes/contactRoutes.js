const express = require('express');
const { body } = require('express-validator');
const {
  submitMessage,
  getMessages,
  updateMessageStatus,
  deleteMessage,
} = require('../controllers/contactController');
const { protectAdmin } = require('../middleware/auth');
const { contactLimiter } = require('../middleware/rateLimiter');
const { validateRequest } = require('../middleware/validate');

const router = express.Router();

router.post(
  '/',
  contactLimiter,
  [
    body('fullName')
      .trim()
      .isLength({ min: 2, max: 100 })
      .withMessage('Full name must be between 2 and 100 characters.'),
    body('email')
      .trim()
      .isEmail()
      .normalizeEmail()
      .withMessage('Please provide a valid email address.'),
    body('subject')
      .trim()
      .isLength({ min: 3, max: 180 })
      .withMessage('Subject must be between 3 and 180 characters.'),
    body('message')
      .trim()
      .isLength({ min: 10, max: 4000 })
      .withMessage('Message must be at least 10 characters long.'),
  ],
  validateRequest,
  submitMessage
);

router.get('/', protectAdmin, getMessages);
router.patch('/:id', protectAdmin, updateMessageStatus);
router.delete('/:id', protectAdmin, deleteMessage);

module.exports = router;
