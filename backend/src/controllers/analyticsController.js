const Project = require('../models/Project');
const Skill = require('../models/Skill');
const Experience = require('../models/Experience');
const Education = require('../models/Education');
const Certification = require('../models/Certification');
const Achievement = require('../models/Achievement');
const Message = require('../models/Message');
const Resume = require('../models/Resume');
const asyncHandler = require('../utils/asyncHandler');

// GET /api/analytics (Protected)
const getDashboardAnalytics = asyncHandler(async (req, res) => {
  const [
    totalProjects,
    featuredProjects,
    totalSkills,
    totalExperience,
    totalEducation,
    totalCertifications,
    totalAchievements,
    totalMessages,
    unreadMessages,
    recentMessages,
    activeResume,
    projectsByCategory,
    skillsByCategory,
    downloadStats,
  ] = await Promise.all([
    Project.countDocuments(),
    Project.countDocuments({ featured: true }),
    Skill.countDocuments(),
    Experience.countDocuments(),
    Education.countDocuments(),
    Certification.countDocuments(),
    Achievement.countDocuments(),
    Message.countDocuments(),
    Message.countDocuments({ status: 'unread' }),
    Message.find().sort({ createdAt: -1 }).limit(5).lean(),
    Resume.findOne({ isActive: true }).sort({ createdAt: -1 }).select('-filePath').lean(),
    Project.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),
    Skill.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 }, avgProficiency: { $avg: '$proficiency' } } },
      { $sort: { count: -1 } },
    ]),
    Resume.aggregate([
      { $group: { _id: null, totalDownloads: { $sum: '$downloadCount' } } },
    ]),
  ]);

  res.json({
    success: true,
    data: {
      counts: {
        projects: totalProjects,
        featuredProjects,
        skills: totalSkills,
        experience: totalExperience,
        education: totalEducation,
        certifications: totalCertifications,
        achievements: totalAchievements,
        messages: totalMessages,
        unreadMessages,
        resumeDownloads: downloadStats[0]?.totalDownloads || 0,
      },
      recentMessages,
      activeResume,
      projectsByCategory: projectsByCategory.map((item) => ({
        category: item._id,
        count: item.count,
      })),
      skillsByCategory: skillsByCategory.map((item) => ({
        category: item._id,
        count: item.count,
        avgProficiency: Math.round(item.avgProficiency),
      })),
    },
  });
});

module.exports = { getDashboardAnalytics };
