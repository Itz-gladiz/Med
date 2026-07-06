const express = require("express");
const router = express.Router();
const pool = require("../config/db");
const { sendApprovalSms } = require("../services/smsService");

// ==========================================
// CREATE APPOINTMENT
// ==========================================
router.post("/", async (req, res) => {
  try {
    const {
      full_name,
      phone,
      reason,
      doctor_type,
      department,
      assigned_doctor,
      date,
      time
    } = req.body;

    if (!full_name || !phone || !reason || !doctor_type || !date || !time) {
      return res.status(400).json({
        error: "Please fill all required fields."
      });
    }

    const result = await pool.query(
      `
      INSERT INTO appointments
      (
        full_name,
        phone,
        reason,
        doctor_type,
        department,
        assigned_doctor,
        date,
        time,
        status
      )
      VALUES
      ($1,$2,$3,$4,$5,$6,$7,$8,'Pending')
      RETURNING *
      `,
      [full_name, phone, reason, doctor_type, department, assigned_doctor, date, time]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
// GET ALL
// ==========================================
router.get("/", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM appointments ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
// GET ONE
// ==========================================
router.get("/:id", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM appointments WHERE id=$1", [req.params.id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Appointment not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
// UPDATE / APPROVE
// ==========================================
router.put("/:id", async (req, res) => {
  try {
    const { assigned_doctor, date, time, status } = req.body;

    let rendezvous_number = null;
    let queue_number = null;
    let queue_status = null;

    if (status === "Approved") {
      rendezvous_number =
        "RDV-" +
        new Date().getFullYear() +
        "-" +
        Math.floor(1000 + Math.random() * 9000);

      const queueResult = await pool.query(
        `
        SELECT COALESCE(MAX(queue_number),0)+1 AS next_queue
        FROM appointments
        WHERE date=$1
        `,
        [date]
      );

      queue_number = queueResult.rows[0].next_queue;
      queue_status = "Waiting";
    }

    const result = await pool.query(
      `
      UPDATE appointments
      SET
        assigned_doctor=$1,
        date=$2,
        time=$3,
        status=$4,
        rendezvous_number=COALESCE($5,rendezvous_number),
        queue_number=COALESCE($6,queue_number),
        queue_status=COALESCE($7,queue_status)
      WHERE id=$8
      RETURNING *
      `,
      [assigned_doctor, date, time, status, rendezvous_number, queue_number, queue_status, req.params.id]
    );

    const appointment = result.rows[0];

    if (appointment.status === "Approved") {
      try {
        const doctorResult = await pool.query(
          `
          SELECT name, specialization
          FROM doctors
          WHERE name=$1
          `,
          [appointment.assigned_doctor]
        );

        const doctor = doctorResult.rows[0];

        await sendApprovalSms({
          phone: appointment.phone,
          patientName: appointment.full_name,
          doctorName: doctor?.name,
          doctorDepartment: doctor?.specialization,
          appointmentDate: appointment.date,
          appointmentTime: appointment.time,
          rendezvousNumber: appointment.rendezvous_number
        });
      } catch (smsErr) {
        console.log(smsErr.message);
      }
    }

    res.json(appointment);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

// ==========================================
// DELETE
// ==========================================
router.delete("/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM appointments WHERE id=$1", [req.params.id]);
    res.json({ message: "Deleted" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
