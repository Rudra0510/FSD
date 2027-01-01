const express = require('express');
const { protect, authorize } = require('../../middleware/auth.middleware');
const { listUsers, updateUserRole } = require('./users.controller');

const router = express.Router();

router.use(protect, authorize('admin'));

router.get('/', listUsers);
router.patch('/:id/role', updateUserRole);

module.exports = router;
