const mongoose = require('mongoose');
const Student = require('../models/Student');

// POST /api/students
async function createStudent(req, res, next) {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({ success: true, data: student });
  } catch (err) {
    res.status(400);
    next(err);
  }
}

module.exports = { createStudent };