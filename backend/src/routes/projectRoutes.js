const express = require('express');
const { body } = require('express-validator');
const {
  getProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
} = require('../controllers/projectController');
const { protectAdmin } = require('../middleware/auth');
const { uploadProjectImage } = require('../middleware/upload');
const { validateRequest } = require('../middleware/validate');

const router = express.Router();

router.get('/', getProjects);
router.get('/:slugOrId', getProjectBySlug);

router.post(
  '/',
  protectAdmin,
  uploadProjectImage.single('imageFile'),
  [
    body('title').trim().isLength({ min: 3, max: 200 }).withMessage('Project title is required.'),
    body('shortDescription')
      .trim()
      .isLength({ min: 10, max: 400 })
      .withMessage('Short description must be at least 10 characters.'),
  ],
  validateRequest,
  createProject
);

router.put(
  '/:id',
  protectAdmin,
  uploadProjectImage.single('imageFile'),
  [
    body('title').optional().trim().isLength({ min: 3, max: 200 }),
    body('shortDescription').optional().trim().isLength({ min: 10, max: 400 }),
  ],
  validateRequest,
  updateProject
);

router.delete('/:id', protectAdmin, deleteProject);

module.exports = router;
