const express = require("express");
const router = express.Router();
const pool = require("../config/db");

// Get all patients
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT p.id, p.user_id, u.full_name, p.gender, p.date_of_birth, p.phone, p.address
      FROM patients p
      LEFT JOIN users u ON p.user_id = u.id
      ORDER BY p.id ASC
    `);
    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching patients:", err.message);
    res.status(500).json({ error: "Failed to fetch patients" });
  }
});

// Get one patient by id
router.get("/:id", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT p.id, p.user_id, u.full_name, u.email, p.gender, p.date_of_birth, p.phone, p.address
       FROM patients p
       LEFT JOIN users u ON p.user_id = u.id
       WHERE p.id = $1`,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Patient not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error fetching patient:", err.message);
    res.status(500).json({ error: "Failed to fetch patient" });
  }
});

// Update patient
router.put("/:id", async (req, res) => {
  const { full_name, email, gender, date_of_birth, phone, address } = req.body;

  try {
    const patientLookup = await pool.query(
      "SELECT user_id FROM patients WHERE id = $1",
      [req.params.id]
    );

    if (patientLookup.rows.length === 0) {
      return res.status(404).json({ error: "Patient not found" });
    }

    const userId = patientLookup.rows[0].user_id;

    const userResult = await pool.query(
      `UPDATE users
       SET full_name = COALESCE($1, full_name), email = COALESCE($2, email)
       WHERE id = $3
       RETURNING id, full_name, email`,
      [full_name, email, userId]
    );

    const patientResult = await pool.query(
      `UPDATE patients
       SET gender = COALESCE($1, gender),
           date_of_birth = COALESCE($2, date_of_birth),
           phone = COALESCE($3, phone),
           address = COALESCE($4, address)
       WHERE id = $5
       RETURNING *`,
      [gender, date_of_birth, phone, address, req.params.id]
    );

    res.json({
      ...patientResult.rows[0],
      full_name: userResult.rows[0].full_name,
      email: userResult.rows[0].email,
    });
  } catch (err) {
    console.error("Error updating patient:", err.message);
    res.status(500).json({ error: "Failed to update patient" });
  }
});

// Create patient (insert into users, then patients)
router.post("/", async (req, res) => {
  const { full_name, email, password, role, gender, date_of_birth, phone, address } = req.body;
  try {
    const userResult = await pool.query(
      `INSERT INTO users (full_name, email, password, role)
       VALUES ($1, $2, $3, $4) RETURNING id, full_name`,
      [full_name, email, password, role]
    );
    const userId = userResult.rows[0].id;

    const patientResult = await pool.query(
      `INSERT INTO patients (user_id, gender, date_of_birth, phone, address)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [userId, gender, date_of_birth, phone, address]
    );

    res.json({ ...patientResult.rows[0], full_name: userResult.rows[0].full_name });
  } catch (err) {
    console.error("Error creating patient:", err.message);
    res.status(500).json({ error: "Failed to create patient" });
  }
});

module.exports = router;
