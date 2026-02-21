const express = require("express");
const Attendance = require("../models/Attendance");
const router = express.Router();

// Mark Attendance
router.post("/", async (req, res) => {
  try {
    const { studentId, subjectId, status } = req.body;
    const today = new Date();
    today.setHours(0,0,0,0);

    const existing = await Attendance.findOne({
      studentId,
      subjectId,
      date: { $gte: today, $lt: new Date(today.getTime() + 24*60*60*1000) }
    });

    if (existing) return res.status(400).json({ message: "Attendance already marked today" });

    const attendance = new Attendance({ studentId, subjectId, status });
    await attendance.save();
    res.status(201).json({ message: "Attendance marked successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get Attendance
router.get("/", async (req, res) => {
  const attendance = await Attendance.find()
    .populate("studentId")
    .populate("subjectId");
  res.json(attendance);
});

module.exports = router;