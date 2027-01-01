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

// GET /api/students
async function getStudents(req, res, next) {
  try {
    const filter = {};
    if (req.query.course) {
      filter.course = req.query.course.trim();
    }
    if (req.query.minAge) {
      filter.age = { $gt: Number(req.query.minAge) };
    }
    const students = await Student.find(filter).sort({ rollNo: 1 });
    res.json({ success: true, count: students.length, data: students });
  } catch (err) {
    next(err);
  }
}

module.exports = { createStudent, getStudents };