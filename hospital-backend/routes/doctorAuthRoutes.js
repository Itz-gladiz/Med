const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const bcrypt = require("bcrypt");

// Doctor login route
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query(
      "SELECT id, name AS full_name, specialization, email, password FROM doctors WHERE email=$1",
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const doctor = result.rows[0];
    let passwordMatches = false;

    if (doctor.password) {
      try {
        passwordMatches = await bcrypt.compare(password, doctor.password);
      } catch (compareErr) {
        passwordMatches = doctor.password === password;
      }
    }

    if (!passwordMatches) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    res.json({
      token: "doctor-token", // replace with JWT in production
      doctor: {
        id: doctor.id,
        full_name: doctor.full_name,
        specialization: doctor.specialization,
        email: doctor.email,
      },
    });
  } catch (err) {
    console.error("Doctor login error:", err);
    res.status(500).json({ error: "Login failed" });
  }
});

module.exports = router;
