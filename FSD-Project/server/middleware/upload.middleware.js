const crypto = require('crypto');
const path = require('path');
const multer = require('multer');
const env = require('../config/env');
const ApiError = require('../utils/ApiError');
const { ensureDir } = require('../utils/fileHelper');

const notesDir = path.join(env.uploadsRoot, 'notes');
const lostFoundDir = path.join(env.uploadsRoot, 'lostFound');

ensureDir(notesDir);
ensureDir(lostFoundDir);

const NOTE_EXTENSIONS = new Set(['.pdf', '.doc', '.docx', '.ppt', '.pptx', '.txt']);
const NOTE_MIMES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'text/plain',
]);

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
const IMAGE_MIMES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/gif']);

function createDiskStorage(destinationDir) {
  return multer.diskStorage({
    destination: (_req, _file, cb) => {
      ensureDir(destinationDir);
      cb(null, destinationDir);
    },
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname || '').toLowerCase();
      const uniqueName = `${Date.now()}-${crypto.randomBytes(8).toString('hex')}${ext}`;
      cb(null, uniqueName);
    },
  });
}

const uploadNoteFile = multer({
  storage: createDiskStorage(notesDir),
  limits: { fileSize: env.maxNoteSizeBytes },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!NOTE_EXTENSIONS.has(ext) || !NOTE_MIMES.has(file.mimetype)) {
      return cb(new ApiError(400, 'Allowed note formats: PDF, DOC, DOCX, PPT, PPTX, TXT.'));
    }
    cb(null, true);
  },
}).single('file');

const uploadItemImage = multer({
  storage: createDiskStorage(lostFoundDir),
  limits: { fileSize: env.maxImageSizeBytes },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!IMAGE_EXTENSIONS.has(ext) || !IMAGE_MIMES.has(file.mimetype)) {
      return cb(new ApiError(400, 'Allowed image formats: JPG, JPEG, PNG, WEBP, GIF.'));
    }
    cb(null, true);
  },
}).single('image');

module.exports = {
  uploadNoteFile,
  uploadItemImage,
  notesDir,
  lostFoundDir,
};
