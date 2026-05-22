const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  patientName: String,
  email: String,
  doctorId: String,
  date: String,
  time: String,
  status: { type: String, default: "pending" }
});

module.exports = mongoose.model("Appointment", appointmentSchema);