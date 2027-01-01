const fs = require('fs');
const path = require('path');
const { Note } = require('./note.model');
const { notesDir } = require('../../middleware/upload.middleware');
const ApiError = require('../../utils/ApiError');
const asyncHandler = require('../../utils/asyncHandler');
const { isValidObjectId, escapeRegex } = require('../../utils/validators');
const { resolveSafePath, safeUnlink } = require('../../utils/fileHelper');

function safeDownloadName(name) {
  return String(name || 'note.pdf').replace(/["\r\n]/g, '').trim() || 'note.pdf';
}

// GET /api/notes
const listNotes = asyncHandler(async (req, res) => {
  const { search, subject, mine } = req.query;
  const filter = {};

  if (mine === 'true') {
    filter.uploadedBy = req.user._id;
  }
  if (subject && typeof subject === 'string' && subject.trim()) {
    filter.subject = { $regex: `^${escapeRegex(subject.trim())}$`, $options: 'i' };
  }
  if (search && typeof search === 'string' && search.trim()) {
    const safe = escapeRegex(search.trim());
    filter.$or = [
      { title: { $regex: safe, $options: 'i' } },
      { subject: { $regex: safe, $options: 'i' } },
      { description: { $regex: safe, $options: 'i' } },
    ];
  }

  const notes = await Note.find(filter)
    .populate('uploadedBy', 'name department year')
    .sort({ createdAt: -1 });

  const subjects = await Note.distinct('subject');

  res.json({
    success: true,
    count: notes.length,
    subjects: subjects.sort((a, b) => a.localeCompare(b)),
    notes,
  });
});

// POST /api/notes
const uploadNote = asyncHandler(async (req, res) => {
  const { title, subject, semester, description } = req.body;

  if (!req.file) {
    throw new ApiError(400, 'Please attach a study material file (PDF, DOC, DOCX, PPT, PPTX, TXT).');
  }
  if (!title || typeof title !== 'string' || title.trim().length < 3) {
    safeUnlink(notesDir, req.file.filename);
    throw new ApiError(400, 'Title must be at least 3 characters.');
  }
  if (!subject || typeof subject !== 'string' || subject.trim().length < 2) {
    safeUnlink(notesDir, req.file.filename);
    throw new ApiError(400, 'Subject is required (at least 2 characters).');
  }

  const note = await Note.create({
    title: title.trim(),
    subject: subject.trim(),
    semester: typeof semester === 'string' ? semester.trim().slice(0, 30) : '',
    description: typeof description === 'string' ? description.trim().slice(0, 1000) : '',
    fileName: req.file.filename,
    originalName: path.basename(req.file.originalname || 'note'),
    mimeType: req.file.mimetype,
    fileSize: req.file.size,
    uploadedBy: req.user._id,
  });

  await note.populate('uploadedBy', 'name department year');

  res.status(201).json({
    success: true,
    message: 'Notes uploaded successfully.',
    note,
  });
});

// GET /api/notes/:id/download
const downloadNote = asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid note ID.');
  }

  const note = await Note.findById(req.params.id);
  if (!note) {
    throw new ApiError(404, 'Note not found.');
  }

  const filePath = resolveSafePath(notesDir, note.fileName);
  if (!filePath || !fs.existsSync(filePath)) {
    throw new ApiError(404, 'Uploaded file is missing on the server.');
  }

  await Note.findByIdAndUpdate(note._id, { $inc: { downloads: 1 } });

  res.setHeader('Content-Type', note.mimeType);
  res.setHeader(
    'Content-Disposition',
    `attachment; filename="${safeDownloadName(note.originalName)}"`
  );
  res.sendFile(filePath);
});

// GET /api/notes/:id/preview
const previewNote = asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid note ID.');
  }

  const note = await Note.findById(req.params.id);
  if (!note) {
    throw new ApiError(404, 'Note not found.');
  }

  const filePath = resolveSafePath(notesDir, note.fileName);
  if (!filePath || !fs.existsSync(filePath)) {
    throw new ApiError(404, 'Uploaded file is missing on the server.');
  }

  res.setHeader('Content-Type', note.mimeType);
  res.setHeader(
    'Content-Disposition',
    `inline; filename="${safeDownloadName(note.originalName)}"`
  );
  res.sendFile(filePath);
});

// DELETE /api/notes/:id (Owner or Admin)
const deleteNote = asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid note ID.');
  }

  const note = await Note.findById(req.params.id);
  if (!note) {
    throw new ApiError(404, 'Note not found.');
  }

  const isOwner = String(note.uploadedBy) === String(req.user._id);
  if (!isOwner && req.user.role !== 'admin') {
    throw new ApiError(403, 'You do not have permission to delete this file.');
  }

  safeUnlink(notesDir, note.fileName);
  await note.deleteOne();

  res.json({
    success: true,
    message: 'Note deleted successfully.',
  });
});

module.exports = {
  listNotes,
  uploadNote,
  downloadNote,
  previewNote,
  deleteNote,
};
