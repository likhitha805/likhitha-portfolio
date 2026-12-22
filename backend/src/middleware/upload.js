const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const env = require('../config/env');
const { ApiError } = require('./errorHandler');

const ensureDir = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

const buildStorage = (subdir) =>
  multer.diskStorage({
    destination: (req, file, cb) => {
      const target = path.join(env.uploads.rootDir, subdir);
      ensureDir(target);
      cb(null, target);
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      const base = crypto.randomBytes(12).toString('hex');
      cb(null, `${Date.now()}-${base}${ext}`);
    },
  });

const ALLOWED_IMAGE_MIME = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const ALLOWED_IMAGE_EXT = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];

const uploadImage = (subdir) =>
  multer({
    storage: buildStorage(subdir),
    limits: { fileSize: env.uploads.maxImageSizeBytes },
    fileFilter: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase();
      if (ALLOWED_IMAGE_MIME.includes(file.mimetype) && ALLOWED_IMAGE_EXT.includes(ext)) {
        cb(null, true);
      } else {
        cb(new ApiError(400, 'Only JPG, PNG, WebP, or GIF image files are allowed.'));
      }
    },
  });

const ALLOWED_RESUME_MIME = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
const ALLOWED_RESUME_EXT = ['.pdf', '.doc', '.docx'];

const uploadResumeFile = multer({
  storage: buildStorage('resumes'),
  limits: { fileSize: env.uploads.maxResumeSizeBytes },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ALLOWED_RESUME_MIME.includes(file.mimetype) && ALLOWED_RESUME_EXT.includes(ext)) {
      cb(null, true);
    } else {
      cb(new ApiError(400, 'Only PDF, DOC, or DOCX resume files are allowed.'));
    }
  },
});

module.exports = {
  uploadProfilePhoto: uploadImage('profiles'),
  uploadProjectImage: uploadImage('projects'),
  uploadResumeFile,
  ensureDir,
};
