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

// GET /api/students/:id
async function getStudentById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(400);
      throw new Error('Invalid student ID');
    }
    const student = await Student.findById(req.params.id);
    if (!student) {
      res.status(404);
      throw new Error('Student not found');
    }
    res.json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
}

// PUT /api/students/:id
async function updateStudent(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(400);
      throw new Error('Invalid student ID');
    }
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!student) {
      res.status(404);
      throw new Error('Student not found');
    }
    res.json({ success: true, data: student });
  } catch (err) {
    next(err);
  }
}

// DELETE /api/students/:id
async function deleteStudent(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      res.status(400);
      throw new Error('Invalid student ID');
    }
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      res.status(404);
      throw new Error('Student not found');
    }
    res.json({ success: true, message: 'Student deleted successfully' });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};