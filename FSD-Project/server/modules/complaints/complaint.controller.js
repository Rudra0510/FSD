const { Complaint, COMPLAINT_CATEGORIES, COMPLAINT_STATUSES } = require('./complaint.model');
const ApiError = require('../../utils/ApiError');
const asyncHandler = require('../../utils/asyncHandler');
const { isValidObjectId, escapeRegex } = require('../../utils/validators');

// GET /api/complaints
const listComplaints = asyncHandler(async (req, res) => {
  const { category, status, search } = req.query;
  const filter = {};

  // Students only see their own complaints; admins see all
  if (req.user.role !== 'admin') {
    filter.submittedBy = req.user._id;
  }

  if (category && COMPLAINT_CATEGORIES.includes(category)) {
    filter.category = category;
  }
  if (status && COMPLAINT_STATUSES.includes(status)) {
    filter.status = status;
  }
  if (search && typeof search === 'string' && search.trim()) {
    const safe = escapeRegex(search.trim());
    filter.$or = [
      { title: { $regex: safe, $options: 'i' } },
      { description: { $regex: safe, $options: 'i' } },
      { location: { $regex: safe, $options: 'i' } },
    ];
  }

  const complaints = await Complaint.find(filter)
    .populate('submittedBy', 'name email department studentId')
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    count: complaints.length,
    complaints,
  });
});

// GET /api/complaints/:id
const getComplaint = asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid complaint ID.');
  }

  const complaint = await Complaint.findById(req.params.id).populate(
    'submittedBy',
    'name email department studentId'
  );
  if (!complaint) {
    throw new ApiError(404, 'Complaint not found.');
  }

  const isOwner = String(complaint.submittedBy._id) === String(req.user._id);
  if (!isOwner && req.user.role !== 'admin') {
    throw new ApiError(403, 'You do not have permission to view this complaint.');
  }

  res.json({ success: true, complaint });
});

// POST /api/complaints
const createComplaint = asyncHandler(async (req, res) => {
  const { title, description, category, location } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length < 3) {
    throw new ApiError(400, 'Title must be at least 3 characters.');
  }
  if (!description || typeof description !== 'string' || description.trim().length < 10) {
    throw new ApiError(400, 'Description must be at least 10 characters.');
  }
  if (!COMPLAINT_CATEGORIES.includes(category)) {
    throw new ApiError(400, `Category must be one of: ${COMPLAINT_CATEGORIES.join(', ')}`);
  }

  const complaint = await Complaint.create({
    title: title.trim(),
    description: description.trim(),
    category,
    location: typeof location === 'string' ? location.trim().slice(0, 120) : '',
    status: 'Pending',
    submittedBy: req.user._id,
  });

  await complaint.populate('submittedBy', 'name email department studentId');

  res.status(201).json({
    success: true,
    message: 'Complaint submitted successfully.',
    complaint,
  });
});

// PATCH /api/complaints/:id/status (Admin only)
const updateComplaintStatus = asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid complaint ID.');
  }

  const { status, adminNote } = req.body;
  if (!COMPLAINT_STATUSES.includes(status)) {
    throw new ApiError(400, `Status must be one of: ${COMPLAINT_STATUSES.join(', ')}`);
  }

  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) {
    throw new ApiError(404, 'Complaint not found.');
  }

  complaint.status = status;
  if (typeof adminNote === 'string') {
    complaint.adminNote = adminNote.trim().slice(0, 1000);
  }
  await complaint.save();
  await complaint.populate('submittedBy', 'name email department studentId');

  res.json({
    success: true,
    message: 'Complaint status updated.',
    complaint,
  });
});

// DELETE /api/complaints/:id
const deleteComplaint = asyncHandler(async (req, res) => {
  if (!isValidObjectId(req.params.id)) {
    throw new ApiError(400, 'Invalid complaint ID.');
  }

  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) {
    throw new ApiError(404, 'Complaint not found.');
  }

  const isOwner = String(complaint.submittedBy) === String(req.user._id);
  const isAdmin = req.user.role === 'admin';

  if (!isOwner && !isAdmin) {
    throw new ApiError(403, 'You do not have permission to delete this complaint.');
  }
  if (!isAdmin && complaint.status !== 'Pending') {
    throw new ApiError(400, 'Only pending complaints can be deleted by students.');
  }

  await complaint.deleteOne();

  res.json({
    success: true,
    message: 'Complaint deleted successfully.',
  });
});

module.exports = {
  listComplaints,
  getComplaint,
  createComplaint,
  updateComplaintStatus,
  deleteComplaint,
};
