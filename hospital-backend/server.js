const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./config/db");
const patientRoutes = require("./routes/patientRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");
const authRoutes = require("./routes/authRoutes");
const adminAppointmentRoutes = require("./routes/adminAppointmentRoutes");
const doctorAuthRoutes = require("./routes/doctorAuthRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const queueRoutes = require("./routes/queueRoutes"); // ✅ Added

const app = express();

app.use(cors());
app.use(express.json());

// Register routes
app.use("/api/appointments", appointmentRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin/appointments", adminAppointmentRoutes);

// Doctor routes
app.use("/api/doctors", doctorRoutes);          // CRUD doctors
app.use("/api/doctor-auth", doctorAuthRoutes);  // LOGIN ONLY

// Queue routes
app.use("/api/queue", queueRoutes); // ✅ Registered

app.get("/", (req, res) => {
  res.send("Hospital API is running...");
});

// Test DB connection
pool.query("SELECT NOW()", (err, result) => {
  if (err) {
    console.error("Database connection failed:", err.message);
  } else {
    console.log("✅ Connected to PostgreSQL");
    console.log(result.rows[0]);
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
