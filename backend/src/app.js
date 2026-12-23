const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const path = require('path');

const env = require('./config/env');
const routes = require('./routes');
const { apiLimiter } = require('./middleware/rateLimiter');
const { sanitizeBody } = require('./middleware/validate');
const { ApiError, notFoundHandler, errorHandler } = require('./middleware/errorHandler');
const { ensureDir } = require('./middleware/upload');

const app = express();

// Ensure uploads directory tree exists
ensureDir(path.join(env.uploads.rootDir, 'profiles'));
ensureDir(path.join(env.uploads.rootDir, 'projects'));
ensureDir(path.join(env.uploads.rootDir, 'resumes'));
ensureDir(path.join(env.uploads.rootDir, 'seed'));

app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);

const corsOptions = {
  origin: (origin, callback) => {
    // Allow non-browser requests (curl, health checks, server-to-server)
    if (!origin) return callback(null, true);
    const normalized = origin.replace(/\/+$/, '');
    if (env.clientUrls.includes(normalized) || !env.isProd) {
      return callback(null, true);
    }
    return callback(new ApiError(403, `Origin ${origin} is not allowed by CORS`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

app.use(compression());
app.use(cookieParser());
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '2mb' }));
app.use(sanitizeBody);

if (!env.isProd) {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Serve uploaded images and seed assets
app.use(
  '/uploads',
  express.static(env.uploads.rootDir, {
    maxAge: '7d',
    index: false,
  })
);

// Rate-limited REST API
app.use('/api', apiLimiter, routes);

app.get('/', (req, res) => {
  res.json({
    success: true,
    name: "Likhitha's AI & ML Portfolio API",
    version: '1.0.0',
    health: '/api/health',
  });
});

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
