const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const DEFAULT_DEV_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
];

const DEFAULT_PROD_ORIGINS = [
  'https://likhitha-portfolio-v9u8.onrender.com',
];

const parseOrigins = (value = '') =>
  String(value)
    .split(',')
    .map((u) => u.trim().replace(/\/+$/, ''))
    .filter(Boolean);

const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  port: parseInt(process.env.PORT || '5000', 10),
  mongodbUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/likhitha_portfolio',
  clientUrls: Array.from(
    new Set([
      ...DEFAULT_PROD_ORIGINS,
      ...(process.env.NODE_ENV === 'production' ? [] : DEFAULT_DEV_ORIGINS),
      ...parseOrigins(process.env.CLIENT_URL),
      ...parseOrigins(process.env.FRONTEND_URL),
    ])
  ),
  jwtSecret: process.env.JWT_SECRET || '',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  adminSetupSecret: process.env.ADMIN_SETUP_SECRET || '',
  smtp: {
    host: process.env.SMTP_HOST || '',
    port: parseInt(process.env.SMTP_PORT || '587', 10),
    secure: process.env.SMTP_SECURE === 'true',
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    fromName: process.env.SMTP_FROM_NAME || 'Likhitha Portfolio',
    receiverEmail: process.env.CONTACT_RECEIVER_EMAIL || process.env.SMTP_USER || '',
  },
  uploads: {
    maxImageSizeBytes: parseInt(process.env.MAX_IMAGE_SIZE_MB || '5', 10) * 1024 * 1024,
    maxResumeSizeBytes: parseInt(process.env.MAX_RESUME_SIZE_MB || '10', 10) * 1024 * 1024,
    rootDir: path.resolve(__dirname, '../../uploads'),
  },
};

if (env.isProd && (!env.jwtSecret || env.jwtSecret.length < 24)) {
  throw new Error('JWT_SECRET must be set to at least 24 characters in production.');
}

if (!env.jwtSecret) {
  console.warn(
    '[WARN] JWT_SECRET is not set in .env. Using an ephemeral development secret — set JWT_SECRET before deploying!'
  );
  env.jwtSecret = require('crypto').randomBytes(32).toString('hex');
}

module.exports = env;
