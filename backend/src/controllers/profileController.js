const fs = require('fs');
const path = require('path');
const Profile = require('../models/Profile');
const env = require('../config/env');
const asyncHandler = require('../utils/asyncHandler');
const { ApiError } = require('../middleware/errorHandler');
const { sanitizeStringList, sanitizeHttpUrl } = require('../utils/sanitize');

// GET /api/profile
const getProfile = asyncHandler(async (req, res) => {
  const profile = await Profile.findOne({ singletonKey: 'primary_profile' }).lean();
  res.json({ success: true, data: profile });
});

// PUT /api/profile (Protected)
const updateProfile = asyncHandler(async (req, res) => {
  const {
    fullName,
    displayName,
    headline,
    tagline,
    role,
    shortBio,
    bio,
    location,
    email,
    phone,
    availability,
    isAvailable,
    typingPhrases,
    focusAreas,
    stats,
    socials,
  } = req.body;

  const update = {
    singletonKey: 'primary_profile',
  };

  if (fullName !== undefined) update.fullName = String(fullName).trim();
  if (displayName !== undefined) update.displayName = String(displayName).trim();
  if (headline !== undefined) update.headline = String(headline).trim();
  if (tagline !== undefined) update.tagline = String(tagline).trim();
  if (role !== undefined) update.role = String(role).trim();
  if (shortBio !== undefined) update.shortBio = String(shortBio).trim();
  if (bio !== undefined) update.bio = String(bio).trim();
  if (location !== undefined) update.location = String(location).trim();
  if (email !== undefined) update.email = String(email).trim().toLowerCase();
  if (phone !== undefined) update.phone = String(phone).trim();
  if (availability !== undefined) update.availability = String(availability).trim();
  if (isAvailable !== undefined) update.isAvailable = Boolean(isAvailable);
  if (typingPhrases !== undefined) update.typingPhrases = sanitizeStringList(typingPhrases);
  if (focusAreas !== undefined) update.focusAreas = sanitizeStringList(focusAreas);
  if (Array.isArray(stats)) {
    update.stats = stats
      .filter((s) => s && s.label && s.value)
      .map((s) => ({ label: String(s.label).trim(), value: String(s.value).trim() }));
  }
  if (socials && typeof socials === 'object') {
    update.socials = {
      github: sanitizeHttpUrl(socials.github),
      linkedin: sanitizeHttpUrl(socials.linkedin),
      twitter: sanitizeHttpUrl(socials.twitter),
      kaggle: sanitizeHttpUrl(socials.kaggle),
      scholar: sanitizeHttpUrl(socials.scholar),
      email: String(socials.email || '').trim().toLowerCase(),
    };
  }

  const profile = await Profile.findOneAndUpdate(
    { singletonKey: 'primary_profile' },
    { $set: update },
    { new: true, upsert: true, runValidators: true }
  );

  res.json({
    success: true,
    message: 'Profile updated successfully.',
    data: profile,
  });
});

// POST /api/profile/photo (Protected)
const uploadProfileImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    throw new ApiError(400, 'Please select an image file to upload.');
  }

  const imageUrl = `/uploads/profiles/${req.file.filename}`;
  const existing = await Profile.findOne({ singletonKey: 'primary_profile' });

  // Clean up previous uploaded profile image (never delete seed assets)
  if (existing?.profileImage && existing.profileImage.startsWith('/uploads/profiles/')) {
    const oldPath = path.join(env.uploads.rootDir, 'profiles', path.basename(existing.profileImage));
    if (fs.existsSync(oldPath)) {
      fs.unlink(oldPath, () => {});
    }
  }

  const profile = await Profile.findOneAndUpdate(
    { singletonKey: 'primary_profile' },
    {
      $set: {
        singletonKey: 'primary_profile',
        profileImage: imageUrl,
      },
      $setOnInsert: {
        fullName: 'Likhitha',
        headline: 'Building Intelligent Digital Experiences.',
      },
    },
    { new: true, upsert: true }
  );

  res.json({
    success: true,
    message: 'Profile photograph updated successfully.',
    data: { profileImage: imageUrl, profile },
  });
});

module.exports = { getProfile, updateProfile, uploadProfileImage };
