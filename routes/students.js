const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Add new student
router.post('/', async (req, res) => {
  try {
    const { name, email, enrollmentNumber, courses } = req.body;
    const student = new Student({ name, email, enrollmentNumber, courses });
    await student.save();
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// View all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// View by ID

// Search by course (query param: ?course=CourseName)
router.get('/search', async (req, res) => {
  try {
    const { course } = req.query;
    if (!course) return res.status(400).json({ error: 'course query parameter is required' });
    const regex = new RegExp(course, 'i');
    const students = await Student.find({ courses: { $in: [regex] } });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// View by ID
router.get('/:id', async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update student
router.put('/:id', async (req, res) => {
  try {
    const updates = req.body;
    const student = await Student.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json(student);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete student
router.delete('/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// (moved search route above to avoid matching as an ID)

module.exports = router;
