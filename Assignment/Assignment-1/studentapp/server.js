const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/StudentDB';
const PORT = process.env.PORT || 5000;

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.log('MongoDB Connection Error:', err.message));

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  rollno: Number,
});

const Student = mongoose.model('Student', studentSchema);

app.post('/add-student', async (req, res) => {
  try {
    const student = new Student({
      name: req.body.name,
      email: req.body.email,
      rollno: req.body.rollno,
    });
    await student.save();
    res.send('Student saved successfully!');
  } catch (err) {
    res.status(500).send('Error saving student');
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
