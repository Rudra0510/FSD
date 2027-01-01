const mongoose = require('mongoose');
const env = require('./env');

// Reuse the Mongoose connection across warm serverless invocations on Vercel
const cached = global._campusConnectMongoose || { conn: null, promise: null };
global._campusConnectMongoose = cached;

async function connectDB({ exitOnError = !env.isVercel } = {}) {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (env.isVercel && !process.env.MONGO_URI) {
    throw new Error('MONGO_URI environment variable is not set on Vercel.');
  }

  try {
    if (!cached.promise) {
      cached.promise = mongoose.connect(env.mongoUri, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 8000,
      });
    }
    cached.conn = await cached.promise;
    console.log(
      `MongoDB connected: ${cached.conn.connection.host}/${cached.conn.connection.name}`
    );
    return cached.conn;
  } catch (err) {
    cached.promise = null;
    console.error('MongoDB connection error:', err.message);
    if (exitOnError) {
      process.exit(1);
    }
    throw err;
  }
}

module.exports = connectDB;
