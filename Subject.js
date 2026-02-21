const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema({
  subjectName: String
}, { timestamps: true });

module.exports = mongoose.model("Subject", subjectSchema);