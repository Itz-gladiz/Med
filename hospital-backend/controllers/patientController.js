const pool = require("../config/db");

// Create patient
const addPatient = async (req, res) => {
  const { user_id, gender, date_of_birth, phone, address } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO patients (user_id, gender, date_of_birth, phone, address)
       VALUES ($1,$2,$3,$4,$5)
       RETURNING *`,
      [user_id, gender, date_of_birth, phone, address]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

// Get all patients
const getPatients = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        p.id,
        p.user_id,
        u.full_name,
        u.email,
        p.gender,
        p.date_of_birth,
        p.phone,
        p.address
      FROM patients p
      JOIN users u
      ON p.user_id = u.id
      ORDER BY p.id
    `);

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

// Update patient
const updatePatient = async (req, res) => {
  const id = req.params.id;
  const { full_name, email, gender, date_of_birth, phone, address } = req.body;

  try {
    const patient = await pool.query(
      "SELECT user_id FROM patients WHERE id=$1",
      [id]
    );

    if (patient.rows.length === 0) {
      return res.status(404).json({ message: "Patient not found" });
    }

    const userId = patient.rows[0].user_id;

    await pool.query(
      "UPDATE users SET full_name=$1, email=$2 WHERE id=$3",
      [full_name, email, userId]
    );

    await pool.query(
      `UPDATE patients
       SET gender=$1,
           date_of_birth=$2,
           phone=$3,
           address=$4
       WHERE id=$5`,
      [gender, date_of_birth, phone, address, id]
    );

    res.json({ message: "Patient updated successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

const deletePatient = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM patients WHERE id=$1", [id]);

    res.json({
      success: true,
      message: "Patient deleted successfully",
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};
module.exports = {
  addPatient,
  getPatients,
  updatePatient,
  deletePatient,
};