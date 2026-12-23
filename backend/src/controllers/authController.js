const Admin = require('../models/Admin');
const env = require('../config/env');
const asyncHandler = require('../utils/asyncHandler');
const generateToken = require('../utils/generateToken');
const { ApiError } = require('../middleware/errorHandler');

const setAuthCookie = (res, token) => {
  res.cookie('portfolio_token', token, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

const formatAdmin = (admin) => ({
  id: admin._id,
  name: admin.name,
  email: admin.email,
  role: admin.role,
  lastLoginAt: admin.lastLoginAt,
  createdAt: admin.createdAt,
});

// GET /api/auth/setup-status
const getSetupStatus = asyncHandler(async (req, res) => {
  const count = await Admin.countDocuments();
  const hasAdmin = count > 0;
  res.json({
    success: true,
    hasAdmin,
    setupEnabled: !hasAdmin && (!env.isProd || Boolean(env.adminSetupSecret)),
  });
});

// POST /api/auth/setup (One-time secure admin creation; permanently disabled once an admin exists)
const setupAdmin = asyncHandler(async (req, res) => {
  const existingCount = await Admin.countDocuments();
  if (existingCount > 0) {
    throw new ApiError(403, 'Public admin registration is disabled.');
  }

  if (env.isProd && !env.adminSetupSecret) {
    throw new ApiError(
      403,
      'Public admin registration is disabled in production. Use the server CLI setup script.'
    );
  }

  const { name, email, password, setupKey } = req.body;

  if (env.adminSetupSecret && setupKey !== env.adminSetupSecret) {
    throw new ApiError(403, 'Invalid admin setup secret key.');
  }

  const passwordHash = await Admin.hashPassword(password);
  const admin = await Admin.create({
    name,
    email,
    passwordHash,
    lastLoginAt: new Date(),
  });

  const token = generateToken(admin._id);
  setAuthCookie(res, token);

  res.status(201).json({
    success: true,
    message: 'Admin account created successfully.',
    token,
    admin: formatAdmin(admin),
  });
});

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const admin = await Admin.findOne({ email: email.toLowerCase().trim() }).select('+passwordHash');
  if (!admin) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const isMatch = await admin.comparePassword(password);
  if (!isMatch || admin.role !== 'admin') {
    throw new ApiError(401, 'Invalid email or password.');
  }

  admin.lastLoginAt = new Date();
  await admin.save();

  const token = generateToken(admin._id);
  setAuthCookie(res, token);

  res.json({
    success: true,
    message: 'Signed in successfully.',
    token,
    admin: formatAdmin(admin),
  });
});

// POST /api/auth/logout
const logout = asyncHandler(async (req, res) => {
  res.clearCookie('portfolio_token', {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? 'none' : 'lax',
  });
  res.json({ success: true, message: 'Signed out successfully.' });
});

// GET /api/auth/me
const getMe = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    admin: formatAdmin(req.admin),
  });
});

module.exports = { getSetupStatus, setupAdmin, login, logout, getMe };
