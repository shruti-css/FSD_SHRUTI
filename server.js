const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public")); // serve frontend

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/doctorApp")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Models
const Doctor = require("./models/Doctor");
const Appointment = require("./models/Appointment");

// Home
app.get("/", (req, res) => {
  res.send("API Running");
});

// Add Doctor
app.post("/add-doctor", async (req, res) => {
  const doctor = new Doctor(req.body);
  await doctor.save();
  res.send("Doctor Added");
});

// Get Doctors
app.get("/doctors", async (req, res) => {
  const doctors = await Doctor.find();
  res.json(doctors);
});

// Book Appointment
app.post("/book", async (req, res) => {
  const appointment = new Appointment(req.body);
  await appointment.save();
  res.send("Appointment Booked");
});

// Get Appointments
app.get("/appointments", async (req, res) => {
  const data = await Appointment.find();
  res.json(data);
});

app.get("/add-many-doctors", async (req, res) => {
  const Doctor = require("./models/Doctor");

  const doctors = [
    { name: "Dr. Mehta", specialization: "Dermatologist", availableSlots: ["11AM", "3PM"] },
    { name: "Dr. Patel", specialization: "Dentist", availableSlots: ["9AM", "1PM"] },
    { name: "Dr. Khan", specialization: "Neurologist", availableSlots: ["12PM", "4PM"] },
    { name: "Dr. Singh", specialization: "Orthopedic", availableSlots: ["10AM", "2PM"] }
  ];

  await Doctor.insertMany(doctors);

  res.send("Multiple Doctors Added");
});

app.post("/update-status", async (req, res) => {
  const { id, status } = req.body;

  const Appointment = require("./models/Appointment");

  await Appointment.findByIdAndUpdate(id, { status });

  res.send("Status Updated");
});

// Start Server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});