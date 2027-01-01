const express = require('express');
const { protect } = require('../../middleware/auth.middleware');
const { uploadNoteFile } = require('../../middleware/upload.middleware');
const {
  listNotes,
  uploadNote,
  downloadNote,
  previewNote,
  deleteNote,
} = require('./note.controller');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(listNotes)
  .post(uploadNoteFile, uploadNote);

router.get('/:id/download', downloadNote);
router.get('/:id/preview', previewNote);
router.delete('/:id', deleteNote);

module.exports = router;
