const express = require("express");
const Student = require("../models/student");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

module.exports = router;