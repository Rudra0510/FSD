const express = require('express');
const { protect, authorize } = require('../../middleware/auth.middleware');
const {
  listComplaints,
  getComplaint,
  createComplaint,
  updateComplaintStatus,
  deleteComplaint,
} = require('./complaint.controller');

const router = express.Router();

router.use(protect);

router.route('/')
  .get(listComplaints)
  .post(createComplaint);

router.route('/:id')
  .get(getComplaint)
  .delete(deleteComplaint);

router.patch('/:id/status', authorize('admin'), updateComplaintStatus);

module.exports = router;
