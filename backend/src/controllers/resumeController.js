const fs = require('fs');
const path = require('path');
const Resume = require('../models/Resume');
const env = require('../config/env');
const asyncHandler = require('../utils/asyncHandler');
const { ApiError } = require('../middleware/errorHandler');

// GET /api/resume (Public - metadata of active resume)
const getActiveResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOne({ isActive: true })
    .sort({ createdAt: -1 })
    .select('-filePath')
    .lean();

  res.json({
    success: true,
    data: resume || null,
  });
});

// GET /api/resume/download (Public - stream active resume file & increment counter)
const downloadResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findOne({ isActive: true }).sort({ createdAt: -1 });
  if (!resume) {
    throw new ApiError(404, 'No resume has been uploaded yet.');
  }

  const resolvedPath = path.resolve(env.uploads.rootDir, 'resumes', path.basename(resume.fileName));
  if (!fs.existsSync(resolvedPath)) {
    throw new ApiError(404, 'Resume file is missing on the server. Please re-upload it in the Admin Dashboard.');
  }

  resume.downloadCount += 1;
  await resume.save();

  res.download(resolvedPath, resume.originalName);
});

// GET /api/resume/all (Protected)
const getAllResumes = asyncHandler(async (req, res) => {
  const resumes = await Resume.find().sort({ createdAt: -1 }).select('-filePath').lean();
  res.json({ success: true, count: resumes.length, data: resumes });
});

// POST /api/resume/upload (Protected - upload & replace active resume)
const uploadResume = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, 'Please select a PDF, DOC, or DOCX file to upload.');
  }

  const title = String(req.body.title || 'Likhitha - Resume').trim();

  // Mark previous resumes inactive
  await Resume.updateMany({ isActive: true }, { $set: { isActive: false } });

  const resume = await Resume.create({
    title,
    originalName: req.file.originalname,
    fileName: req.file.filename,
    filePath: req.file.path,
    mimeType: req.file.mimetype,
    fileSize: req.file.size,
    isActive: true,
    uploadedBy: req.admin?._id || null,
  });

  const safeData = resume.toObject();
  delete safeData.filePath;

  res.status(201).json({
    success: true,
    message: 'Resume uploaded and published successfully.',
    data: safeData,
  });
});

// DELETE /api/resume/:id (Protected)
const deleteResume = asyncHandler(async (req, res) => {
  const resume = await Resume.findByIdAndDelete(req.params.id);
  if (!resume) throw new ApiError(404, 'Resume record not found.');

  const resolvedPath = path.resolve(env.uploads.rootDir, 'resumes', path.basename(resume.fileName));
  if (fs.existsSync(resolvedPath)) {
    fs.unlink(resolvedPath, () => {});
  }

  if (resume.isActive) {
    const latest = await Resume.findOne().sort({ createdAt: -1 });
    if (latest) {
      latest.isActive = true;
      await latest.save();
    }
  }

  res.json({ success: true, message: 'Resume deleted successfully.' });
});

module.exports = {
  getActiveResume,
  downloadResume,
  getAllResumes,
  uploadResume,
  deleteResume,
};
