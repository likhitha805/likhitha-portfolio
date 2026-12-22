const { validationResult } = require('express-validator');
const { ApiError } = require('./errorHandler');
const { stripDangerousKeys } = require('../utils/sanitize');

const validateRequest = (req, res, next) => {
  const result = validationResult(req);
  if (!result.isEmpty()) {
    const errors = result.array().map((e) => ({
      field: e.path || e.param,
      message: e.msg,
    }));
    return next(new ApiError(400, errors[0].message, errors));
  }
  return next();
};

const sanitizeBody = (req, res, next) => {
  if (req.body && typeof req.body === 'object') {
    req.body = stripDangerousKeys(req.body);
  }
  if (req.query && typeof req.query === 'object') {
    req.query = stripDangerousKeys(req.query);
  }
  next();
};

module.exports = { validateRequest, sanitizeBody };
