const express = require('express');
const { body } = require('express-validator');
const {
  getSetupStatus,
  setupAdmin,
  login,
  logout,
  getMe,
} = require('../controllers/authController');
const { protectAdmin } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');
const { validateRequest } = require('../middleware/validate');

const router = express.Router();

router.get('/setup-status', getSetupStatus);

router.post(
  '/setup',
  authLimiter,
  [
    body('name').trim().isLength({ min: 2, max: 80 }).withMessage('Name must be 2-80 characters.'),
    body('email').trim().isEmail().normalizeEmail().withMessage('Please provide a valid email.'),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters long.')
      .matches(/[A-Z]/)
      .withMessage('Password must include at least one uppercase letter.')
      .matches(/[a-z]/)
      .withMessage('Password must include at least one lowercase letter.')
      .matches(/[0-9]/)
      .withMessage('Password must include at least one number.'),
  ],
  validateRequest,
  setupAdmin
);

router.post(
  '/login',
  authLimiter,
  [
    body('email').trim().isEmail().normalizeEmail().withMessage('Valid email is required.'),
    body('password').notEmpty().withMessage('Password is required.'),
  ],
  validateRequest,
  login
);

router.post('/logout', logout);
router.get('/me', protectAdmin, getMe);

module.exports = router;
