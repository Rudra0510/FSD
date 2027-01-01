const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Student name is required'],
    trim: true,
  },
  rollNo: {
    type: Number,
    required: [true, 'Roll number is required'],
    unique: true,
  },
  age: {
    type: Number,
    min: [1, 'Age must be positive'],
  },
  course: {
    type: String,
    required: [true, 'Course is required'],
    trim: true,
  },
});

module.exports = mongoose.model('Student', studentSchema);