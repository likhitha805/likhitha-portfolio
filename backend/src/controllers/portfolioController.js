const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Experience = require('../models/Experience');
const Education = require('../models/Education');
const Certification = require('../models/Certification');
const Achievement = require('../models/Achievement');
const Resume = require('../models/Resume');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/portfolio
const getPortfolioOverview = asyncHandler(async (req, res) => {
  const [
    profile,
    projects,
    skills,
    experience,
    education,
    certifications,
    achievements,
    resume,
  ] = await Promise.all([
    Profile.findOne({ singletonKey: 'primary_profile' }).lean(),
    Project.find().sort({ order: 1, featured: -1, createdAt: -1 }).lean(),
    Skill.find().sort({ category: 1, order: 1, name: 1 }).lean(),
    Experience.find().sort({ order: 1, createdAt: -1 }).lean(),
    Education.find().sort({ order: 1, createdAt: -1 }).lean(),
    Certification.find().sort({ order: 1, createdAt: -1 }).lean(),
    Achievement.find().sort({ order: 1, createdAt: -1 }).lean(),
    Resume.findOne({ isActive: true }).sort({ createdAt: -1 }).select('-filePath').lean(),
  ]);

  res.json({
    success: true,
    data: {
      profile,
      projects,
      skills,
      experience,
      education,
      certifications,
      achievements,
      resume,
    },
  });
});

module.exports = { getPortfolioOverview };
