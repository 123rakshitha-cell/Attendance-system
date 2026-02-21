const express = require("express");
const Subject = require("../models/Subject");
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const subject = new Subject(req.body);
    await subject.save();
    res.json(subject);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/", async (req, res) => {
  const subjects = await Subject.find();
  res.json(subjects);
});

module.exports = router;