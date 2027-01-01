const mongoose = require('mongoose');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_REGEX.test(email.trim());
}

function cleanString(value, { min = 0, max = 500 } = {}) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (trimmed.length < min || trimmed.length > max) return '';
  return trimmed;
}

/**
 * Escapes special regex characters to prevent ReDoS or invalid Mongo regex queries.
 */
function escapeRegex(value) {
  if (typeof value !== 'string') return '';
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

module.exports = {
  isValidObjectId,
  isValidEmail,
  cleanString,
  escapeRegex,
};
