const express = require("express");
const router = express.Router();

const pool = require("../config/db");
const { sendApprovalSms } = require("../services/smsService");
const { predictConsultationTime } = require("../services/predictionService");

// =====================================
// GET ALL APPOINTMENTS
// =====================================
router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM appointments ORDER BY id DESC"
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch appointments" });
  }
});

// =====================================
// GET SINGLE APPOINTMENT
// =====================================
router.get("/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM appointments WHERE id=$1",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Appointment not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch appointment" });
  }
});

// =====================================
// UPDATE APPOINTMENT
// =====================================
router.put("/:id", async (req, res) => {
  const {
    assigned_doctor,
    appointment_date,
    appointment_time,
    status: newStatus
  } = req.body;

  let rendezvous_number = null;
  let queue_number = null;
  let finalStatus = newStatus;

  try {
    // =====================================
    // ONLY WHEN APPROVED
    // =====================================
    if (newStatus === "Approved") {
      // Generate Rendezvous Number
      rendezvous_number =
        "RDV-" +
        new Date().getFullYear() +
        "-" +
        Math.floor(1000 + Math.random() * 9000);

      // Generate UNIQUE queue number
      const queueResult = await pool.query(`
        SELECT COALESCE(MAX(queue_number),0)+1 AS next_queue
        FROM appointments
      `);

      queue_number = queueResult.rows[0].next_queue;

      // Move patient into queue
      finalStatus = "Waiting";
    }

    // =====================================
    // UPDATE DATABASE
    // =====================================
    const result = await pool.query(
      `
      UPDATE appointments
      SET
        assigned_doctor=$1,
        appointment_date=$2,
        appointment_time=$3,
        rendezvous_number=COALESCE($4,rendezvous_number),
        queue_number=COALESCE($5,queue_number),
        status=$6
      WHERE id=$7
      RETURNING *
      `,
      [
        assigned_doctor,
        appointment_date,
        appointment_time,
        rendezvous_number,
        queue_number,
        finalStatus,
        req.params.id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Appointment not found" });
    }

    const updated = result.rows[0];

    // =====================================
    // PREDICT CONSULTATION TIME
    // =====================================
    if (updated.status === "Waiting") {
      try {
        await predictConsultationTime(updated.id);
      } catch (predictionErr) {
        console.error("Prediction failed:", predictionErr.message);
      }
    }

    // =====================================
    // SEND SMS
    // =====================================
    if (updated.status === "Waiting") {
      try {
        const doctorResult = await pool.query(
          `
          SELECT name, specialization
          FROM doctors
          WHERE name=$1
          `,
          [updated.assigned_doctor]
        );

        const doctor = doctorResult.rows[0];

        await sendApprovalSms({
          phone: updated.phone,
          patientName: updated.full_name,
          doctorName: doctor?.name || "Doctor",
          doctorDepartment: doctor?.specialization || "General",
          appointmentDate: updated.appointment_date,
          appointmentTime: updated.appointment_time,
          rendezvousNumber: updated.rendezvous_number,
        });
      } catch (smsErr) {
        console.error("SMS sending failed:", smsErr.message);
      }
    }

    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// =====================================
// DELETE APPOINTMENT
// =====================================
router.delete("/:id", async (req, res) => {
  try {
    const result = await pool.query(
      `
      DELETE FROM appointments
      WHERE id=$1
      RETURNING *
      `,
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Appointment not found" });
    }

    res.json({ message: "Appointment deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete appointment" });
  }
});

module.exports = router;
