const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();
const port = 8081;

mongoose.connect('mongodb://127.0.0.1:27017/etfGA');

const db = mongoose.connection;
db.on('error', (error) => {
  console.error('Connection error:', error);
  process.exit(1); 
});
db.once('open', () => {
  console.log('Connected to MongoDB');
});

const studentSchema = new mongoose.Schema({
  sid: Number,
  firstName: String,
  lastName: String,
  email: String,
  city: String,
  course: String,
  guardian: String,
  subject: String 
});

const Student = mongoose.model('Student', studentSchema);

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));




app.post('/api/students', async (req, res) => {
  console.log('Received request body:', req.body); 
  const newStudent = new Student(req.body);
  try {
    const savedStudent = await newStudent.save();
    res.status(201).json(savedStudent);
  } catch (err) {
    res.status(400).send(err);
  }
});


app.get('/api/students/sid/:sid', async (req, res) => {
  try {
    const student = await Student.findOne({ sid: req.params.sid });
    if (student) {
      res.json(student);
    } else {
      res.status(404).send('Student not found');
    }
  } catch (err) {
    res.status(500).send(err);
  }
});

app.get('/api/students', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.get('/api/students/firstname/:firstName', async (req, res) => {
  try {
    const students = await Student.find({ firstName: req.params.firstName });
    res.json(students);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.get('/api/students/lastname/:lastName', async (req, res) => {
  try {
    const students = await Student.find({ lastName: req.params.lastName });
    res.json(students);
  } catch (err) {
    res.status500.send(err);
  }
});

app.get('/api/students/email/:email', async (req, res) => {
  try {
    const students = await Student.find({ email: req.params.email });
    res.json(students);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.get('/api/students/city/:city', async (req, res) => {
  try {
    const students = await Student.find({ city: req.params.city });
    res.json(students);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.get('/api/students/course/:course', async (req, res) => {
  try {
    const students = await Student.find({ course: req.params.course });
    res.json(students);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.get('/api/students/guardian/:guardian', async (req, res) => {
  try {
    const students = await Student.find({ guardian: req.params.guardian });
    res.json(students);
  } catch (err) {
    res.status(500).send(err);
  }
});

app.put('/api/students/sid/:sid', async (req, res) => {
  try {
    const updatedStudent = await Student.findOneAndUpdate(
      { sid: req.params.sid },
      req.body,
      { new: true }
    );
    res.json(updatedStudent);
  } catch (err) {
    res.status(400).send(err);
  }
});

app.put('/api/students/firstname/:firstName', async (req, res) => {
  try {
    const updatedStudent = await Student.findOneAndUpdate(
      { firstName: req.params.firstName },
      req.body,
      { new: true }
    );
    res.json(updatedStudent);
  } catch (err) {
    res.status(400).send(err);
  }
});

app.delete('/api/students/:id', async (req, res) => {
  try {
    const deletedStudent = await Student.findByIdAndDelete(req.params.id);
    if (deletedStudent) {
      res.json(deletedStudent);
    } else {
      res.status(404).send('Student not found');
    }
  } catch (err) {
    res.status(500).send(err);
  }
});

app.listen(port, () => {
  console.log(`Running at http://localhost:${port}`);
});
