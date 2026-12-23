const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const env = require('../config/env');
const { ApiError } = require('./errorHandler');
const asyncHandler = require('../utils/asyncHandler');

const protectAdmin = asyncHandler(async (req, res, next) => {
  let token = null;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies && req.cookies.portfolio_token) {
    token = req.cookies.portfolio_token;
  }

  if (!token) {
    throw new ApiError(401, 'Authentication required. Please sign in.');
  }

  let decoded;
  try {
    decoded = jwt.verify(token, env.jwtSecret);
  } catch (err) {
    throw new ApiError(401, 'Invalid or expired authentication token.');
  }

  if (decoded.role && decoded.role !== 'admin') {
    throw new ApiError(403, 'Access denied. Administrator privileges required.');
  }

  const admin = await Admin.findById(decoded.id).select('-passwordHash');
  if (!admin) {
    throw new ApiError(401, 'Admin account no longer exists.');
  }

  if (admin.role !== 'admin') {
    throw new ApiError(403, 'Access denied. Administrator privileges required.');
  }

  req.admin = admin;
  next();
});

module.exports = { protectAdmin };
