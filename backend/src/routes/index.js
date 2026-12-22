const express = require('express');
const mongoose = require('mongoose');
const { isSmtpConfigured } = require('../services/emailService');

const authRoutes = require('./authRoutes');
const portfolioRoutes = require('./portfolioRoutes');
const profileRoutes = require('./profileRoutes');
const projectRoutes = require('./projectRoutes');
const skillRoutes = require('./skillRoutes');
const experienceRoutes = require('./experienceRoutes');
const educationRoutes = require('./educationRoutes');
const certificationRoutes = require('./certificationRoutes');
const achievementRoutes = require('./achievementRoutes');
const contactRoutes = require('./contactRoutes');
const resumeRoutes = require('./resumeRoutes');
const analyticsRoutes = require('./analyticsRoutes');

const router = express.Router();

router.get('/health', (req, res) => {
  const dbStates = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  res.json({
    success: true,
    status: 'ok',
    timestamp: new Date().toISOString(),
    database: dbStates[mongoose.connection.readyState] || 'unknown',
    smtpConfigured: isSmtpConfigured(),
  });
});

router.use('/auth', authRoutes);
router.use('/portfolio', portfolioRoutes);
router.use('/profile', profileRoutes);
router.use('/projects', projectRoutes);
router.use('/skills', skillRoutes);
router.use('/experience', experienceRoutes);
router.use('/education', educationRoutes);
router.use('/certifications', certificationRoutes);
router.use('/achievements', achievementRoutes);
router.use('/contact', contactRoutes);
router.use('/resume', resumeRoutes);
router.use('/analytics', analyticsRoutes);

module.exports = router;
