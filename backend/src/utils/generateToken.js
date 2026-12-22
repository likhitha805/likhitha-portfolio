const jwt = require('jsonwebtoken');
const env = require('../config/env');

const generateToken = (adminId) => {
  return jwt.sign({ id: adminId, role: 'admin' }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });
};

module.exports = generateToken;
