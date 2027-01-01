const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentDB';
const PORT = process.env.PORT || 5000;

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected to studentDB'))
  .catch((err) => console.error('MongoDB connection error:', err.message));

const Student = mongoose.model('Student', {
  name: String,
  rollno: Number,
  age: Number,
  course: String,
});

app.post('/students', async (req, res) => {
  const student = await Student.create(req.body);
  res.status(201).json({ message: 'Student Added Successfully', student });
});

app.get('/students', async (req, res) => {
  const data = await Student.find();
  res.json(data);
});

app.get('/students/:id', async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json(student);
});

app.put('/students/:id', async (req, res) => {
  const updated = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ message: 'Student Updated', student: updated });
});

app.delete('/students/:id', async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: 'Student Deleted' });
});

app.listen(PORT, () => {
  console.log(`Server Started on http://localhost:${PORT}`);
});