const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const bcrypt = require("bcrypt");

/**
 * CREATE DOCTOR
 */
router.post("/", async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      gender,
      specialization,
      department,
      qualification,
      experience,
      start_time,
      end_time,
      password,
      status = "Available"
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
      `INSERT INTO doctors (
        name, email, phone, gender, specialization, department,
        qualification, experience, status, start_time, end_time, password
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
      RETURNING *`,
      [
        name,
        email,
        phone,
        gender,
        specialization,
        department,
        qualification,
        experience,
        status,
        start_time,
        end_time,
        hashedPassword
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error creating doctor:", err);
    res.status(500).json({ error: "Server error" });
  }
});

/**
 * GET ALL DOCTORS (🔥 THIS WAS MISSING)
 */
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM doctors ORDER BY id DESC"
    );

    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching doctors:", err);
    res.status(500).json({ error: "Failed to fetch doctors" });
  }
});

/**
 * GET ONE DOCTOR
 */
router.get("/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM doctors WHERE id = $1",
      [req.params.id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch doctor" });
  }
});

/**
 * GET DOCTOR'S ASSIGNED PATIENTS
 */
router.get("/:id/patients", async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT a.id, a.patient_name, a.patient_email, a.patient_phone, a.appointment_date,
              a.appointment_time, a.status, a.rendezvous_number, a.assigned_doctor,
              d.name AS doctor_name
       FROM appointments a
       LEFT JOIN doctors d ON d.id = a.assigned_doctor
       WHERE a.assigned_doctor = $1
       ORDER BY a.appointment_date, a.appointment_time, a.id DESC`,
      [req.params.id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error("Error fetching assigned patients:", err);
    res.status(500).json({ error: "Failed to fetch assigned patients" });
  }
});

/**
 * DOCTOR MARKS PATIENT ATTENDANCE / AVAILABILITY
 */
router.put("/:doctorId/patients/:appointmentId", async (req, res) => {
  try {
    const { doctorId, appointmentId } = req.params;
    const { status, availability_note } = req.body;

    const result = await pool.query(
      `UPDATE appointments
       SET status = COALESCE($1, status),
           availability_note = COALESCE($2, availability_note)
       WHERE id = $3 AND assigned_doctor = $4
       RETURNING id, patient_name, patient_email, patient_phone, appointment_date,
                 appointment_time, status, rendezvous_number, availability_note, assigned_doctor`,
      [status, availability_note, appointmentId, doctorId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Appointment not found for this doctor" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error updating patient availability:", err);
    res.status(500).json({ error: "Failed to update patient availability" });
  }
});

/**
 * UPDATE DOCTOR
 */
router.put("/:id", async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      gender,
      specialization,
      department,
      qualification,
      experience,
      start_time,
      end_time,
      status
    } = req.body;

    const result = await pool.query(
      `UPDATE doctors SET
        name=$1,
        email=$2,
        phone=$3,
        gender=$4,
        specialization=$5,
        department=$6,
        qualification=$7,
        experience=$8,
        start_time=$9,
        end_time=$10,
        status=$11
      WHERE id=$12
      RETURNING *`,
      [
        name,
        email,
        phone,
        gender,
        specialization,
        department,
        qualification,
        experience,
        start_time,
        end_time,
        status,
        req.params.id
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: "Failed to update doctor" });
  }
});

module.exports = router;