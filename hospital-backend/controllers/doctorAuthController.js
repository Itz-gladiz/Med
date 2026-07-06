// controllers/doctorAuthController.js
const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.doctorLogin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await pool.query("SELECT * FROM doctors WHERE email = $1", [email]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const doctor = result.rows[0];
    const match = await bcrypt.compare(password, doctor.password);
    if (!match) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: doctor.id, role: "doctor" },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({ token, role: "doctor" });
  } catch (err) {
    console.error("Doctor login error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
