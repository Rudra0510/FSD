const mongoose = require('mongoose');
const User = require('../auth/user.model');
const ApiError = require('../../utils/ApiError');
const asyncHandler = require('../../utils/asyncHandler');

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// GET /api/users (admin only)
const listUsers = asyncHandler(async (req, res) => {
  const { search = '', role = '' } = req.query;
  const filter = {};

  if (role === 'student' || role === 'admin') {
    filter.role = role;
  }

  const trimmedSearch = typeof search === 'string' ? search.trim() : '';
  if (trimmedSearch) {
    const pattern = new RegExp(escapeRegex(trimmedSearch), 'i');
    filter.$or = [
      { name: pattern },
      { email: pattern },
      { department: pattern },
      { studentId: pattern },
    ];
  }

  const [users, total, students, admins] = await Promise.all([
    User.find(filter).select('-password').sort({ createdAt: -1 }),
    User.countDocuments(),
    User.countDocuments({ role: 'student' }),
    User.countDocuments({ role: 'admin' }),
  ]);

  res.json({
    success: true,
    users: users.map((u) => u.toSafeJSON()),
    counts: { total, students, admins },
  });
});

// PATCH /api/users/:id/role (admin only)
const updateUserRole = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  if (!mongoose.isValidObjectId(id)) {
    throw new ApiError(400, 'Invalid user ID.');
  }
  if (role !== 'student' && role !== 'admin') {
    throw new ApiError(400, 'Role must be either "student" or "admin".');
  }
  if (String(req.user._id) === String(id) && role !== 'admin') {
    throw new ApiError(400, 'You cannot remove your own admin access.');
  }

  const user = await User.findByIdAndUpdate(
    id,
    { role },
    { new: true, runValidators: true }
  ).select('-password');

  if (!user) {
    throw new ApiError(404, 'User not found.');
  }

  res.json({
    success: true,
    message: `Updated ${user.name}'s role to ${role}.`,
    user: user.toSafeJSON(),
  });
});

module.exports = { listUsers, updateUserRole };
