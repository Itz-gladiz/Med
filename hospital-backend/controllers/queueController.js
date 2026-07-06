const pool = require("../config/db");

// ======================================
// GET QUEUE
// ======================================
const getTodayQueue = async (req, res) => {
  try {

    const result = await pool.query(`
      SELECT
        id,
        queue_number,
        rendezvous_number,
        full_name,
        assigned_doctor,
        department,
        appointment_time,
        estimated_wait_minutes,
        predicted_consultation_time,
        status
      FROM appointments
      WHERE queue_number IS NOT NULL
      ORDER BY queue_number ASC
    `);

    res.json(result.rows);

  } catch (err) {

    console.error("Queue Error:", err);

    res.status(500).json({
      error: err.message
    });

  }
};


// ======================================
// START CONSULTATION
// ======================================
const startConsultation = async (req, res) => {

  try {

    const { id } = req.params;

    const result = await pool.query(
      `
      UPDATE appointments
      SET status='In Consultation'
      WHERE id=$1
      RETURNING *
      `,
      [id]
    );

    res.json(result.rows[0]);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      error: "Server Error"
    });

  }

};


// ======================================
// COMPLETE CONSULTATION
// ======================================
const completeConsultation = async (req, res) => {

  try {

    const { id } = req.params;

    const result = await pool.query(
      `
      UPDATE appointments
      SET status='Completed'
      WHERE id=$1
      RETURNING *
      `,
      [id]
    );

    res.json(result.rows[0]);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      error: "Server Error"
    });

  }

};

module.exports = {
  getTodayQueue,
  startConsultation,
  completeConsultation,
};