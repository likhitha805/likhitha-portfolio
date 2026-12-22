const express = require('express');
const { body } = require('express-validator');
const {
  getProfile,
  updateProfile,
  uploadProfileImage,
} = require('../controllers/profileController');
const { protectAdmin } = require('../middleware/auth');
const { uploadProfilePhoto } = require('../middleware/upload');
const { validateRequest } = require('../middleware/validate');

const router = express.Router();

router.get('/', getProfile);

router.put(
  '/',
  protectAdmin,
  [
    body('fullName').optional().trim().isLength({ min: 2, max: 100 }),
    body('headline').optional().trim().isLength({ min: 4, max: 160 }),
    body('email').optional({ checkFalsy: true }).trim().isEmail().withMessage('Invalid email address.'),
  ],
  validateRequest,
  updateProfile
);

router.post(
  '/photo',
  protectAdmin,
  uploadProfilePhoto.single('photo'),
  uploadProfileImage
);

module.exports = router;
