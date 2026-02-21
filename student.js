const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  rollNo: String,
  className: String
}, { timestamps: true });

module.exports = mongoose.model("student", studentSchema);