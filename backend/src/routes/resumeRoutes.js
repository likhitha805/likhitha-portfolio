const express = require('express');
const {
  getActiveResume,
  downloadResume,
  viewResume,
  getAllResumes,
  uploadResume,
  deleteResume,
} = require('../controllers/resumeController');
const { protectAdmin } = require('../middleware/auth');
const { uploadResumeFile } = require('../middleware/upload');

const router = express.Router();

router.get('/', getActiveResume);
router.get('/download', downloadResume);
router.get('/view', viewResume);
router.get('/all', protectAdmin, getAllResumes);
router.post('/upload', protectAdmin, uploadResumeFile.single('resume'), uploadResume);
router.delete('/:id', protectAdmin, deleteResume);

module.exports = router;
