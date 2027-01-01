const jwt = require('jsonwebtoken');
const env = require('../../config/env');
const User = require('./user.model');
const ApiError = require('../../utils/ApiError');
const asyncHandler = require('../../utils/asyncHandler');
const { isValidEmail } = require('../../utils/validators');

function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });
}

// POST /api/auth/register
const register = asyncHandler(async (req, res) => {
  const { name, email, password, department, year, phone, studentId } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    throw new ApiError(400, 'Please enter your full name (at least 2 characters).');
  }
  if (!isValidEmail(email)) {
    throw new ApiError(400, 'Please enter a valid email address.');
  }
  if (!password || typeof password !== 'string' || password.length < 6) {
    throw new ApiError(400, 'Password must be at least 6 characters long.');
  }

  const normalizedEmail = email.trim().toLowerCase();
  const existing = await User.findOne({ email: normalizedEmail });
  if (existing) {
    throw new ApiError(409, 'An account with this email already exists.');
  }

  // Always create self-registered users as students; never trust role from req.body
  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password,
    role: 'student',
    department: typeof department === 'string' ? department.trim().slice(0, 80) : '',
    year: typeof year === 'string' ? year.trim().slice(0, 30) : '',
    phone: typeof phone === 'string' ? phone.trim().slice(0, 20) : '',
    studentId: typeof studentId === 'string' ? studentId.trim().slice(0, 40) : '',
  });

  const token = signToken(user);

  res.status(201).json({
    success: true,
    message: 'Account created successfully.',
    token,
    user: user.toSafeJSON(),
  });
});

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!isValidEmail(email) || !password || typeof password !== 'string') {
    throw new ApiError(400, 'Please provide a valid email and password.');
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, 'Invalid email or password.');
  }

  const token = signToken(user);

  res.json({
    success: true,
    message: 'Logged in successfully.',
    token,
    user: user.toSafeJSON(),
  });
});

// GET /api/auth/me
const getMe = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    user: req.user.toSafeJSON(),
  });
});

// PATCH /api/auth/profile
const updateProfile = asyncHandler(async (req, res) => {
  const allowedFields = ['name', 'department', 'year', 'phone', 'studentId'];
  const updates = {};

  for (const field of allowedFields) {
    if (typeof req.body[field] === 'string') {
      updates[field] = req.body[field].trim();
    }
  }

  if (updates.name !== undefined && updates.name.length < 2) {
    throw new ApiError(400, 'Name must be at least 2 characters.');
  }

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  });

  res.json({
    success: true,
    message: 'Profile updated successfully.',
    user: user.toSafeJSON(),
  });
});

// PATCH /api/auth/password
const changePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;

  if (!currentPassword || !newPassword) {
    throw new ApiError(400, 'Current password and new password are required.');
  }
  if (typeof newPassword !== 'string' || newPassword.length < 6) {
    throw new ApiError(400, 'New password must be at least 6 characters long.');
  }

  const user = await User.findById(req.user._id).select('+password');
  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    throw new ApiError(400, 'Current password is incorrect.');
  }

  user.password = newPassword;
  await user.save();

  res.json({
    success: true,
    message: 'Password updated successfully.',
  });
});

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
};
