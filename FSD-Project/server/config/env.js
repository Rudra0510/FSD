const os = require('os');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '..', '.env') });

const isVercel = Boolean(process.env.VERCEL);

const env = {
  isVercel,
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/campusconnect',
  jwtSecret: process.env.JWT_SECRET || '',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  vercelUrl: process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '',
  maxNoteSizeBytes: (Number(process.env.MAX_NOTE_SIZE_MB) || 15) * 1024 * 1024,
  maxImageSizeBytes: (Number(process.env.MAX_IMAGE_SIZE_MB) || 5) * 1024 * 1024,
  // Vercel serverless functions have a read-only project directory; /tmp is writable
  uploadsRoot: isVercel
    ? path.join(os.tmpdir(), 'campusconnect-uploads')
    : path.join(__dirname, '..', 'uploads'),
};

if (!env.jwtSecret && !isVercel) {
  throw new Error('JWT_SECRET is required. Copy server/.env.example to server/.env and set JWT_SECRET.');
}

module.exports = env;
