const path = require('path');
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const env = require('./config/env');
const connectDB = require('./config/db');
const { registerModules } = require('./modules');
const { notFound, errorHandler } = require('./middleware/error.middleware');
const ApiError = require('./utils/ApiError');

const app = express();

// Allowed CORS origins (supports local dev, configured CLIENT_URL, and Vercel preview/prod URLs)
const allowedOrigins = new Set(
  [
    ...env.clientUrl.split(',').map((url) => url.trim()),
    env.vercelUrl,
  ].filter(Boolean)
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.has(origin) || origin.endsWith('.vercel.app')) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Static serving strictly for Lost & Found item images (notes use authenticated endpoints)
app.use(
  '/uploads/lostFound',
  express.static(path.join(env.uploadsRoot, 'lostFound'), {
    fallthrough: false,
    dotfiles: 'deny',
  })
);

// Health check (does not require DB to be ready so deployment probes succeed immediately)
app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    service: 'CampusConnect API',
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    environment: env.isVercel ? 'vercel-serverless' : env.nodeEnv,
    timestamp: new Date().toISOString(),
  });
});

// Ensure MongoDB connection & required secrets for API routes (serverless-safe)
app.use('/api', async (_req, _res, next) => {
  if (!env.jwtSecret) {
    return next(
      new ApiError(500, 'Server misconfiguration: JWT_SECRET environment variable is missing.')
    );
  }
  try {
    await connectDB();
    next();
  } catch (err) {
    next(new ApiError(503, `Database connection unavailable: ${err.message}`));
  }
});

// Register feature modules
registerModules(app);

// Error handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;
