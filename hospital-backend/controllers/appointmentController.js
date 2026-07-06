const pool = require("../config/db");
const { sendApprovalSms } = require("../services/smsService");

const updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      assigned_doctor,
      appointment_date,
      appointment_time,
      status,
    } = req.body;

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
        WHERE appointment_date=$1
        `,
        [appointment_date]
      );

      queue_number = queueResult.rows[0].next_queue;

      queue_status = "Waiting";
    }

    const result = await pool.query(
      `
      UPDATE appointments
      SET
        assigned_doctor=$1,
        appointment_date=$2,
        appointment_time=$3,
        status=$4,
        rendezvous_number=COALESCE($5,rendezvous_number),
        queue_number=COALESCE($6,queue_number),
        queue_status=COALESCE($7,queue_status)
      WHERE id=$8
      RETURNING *
      `,
      [
        assigned_doctor,
        appointment_date,
        appointment_time,
        status,
        rendezvous_number,
        queue_number,
        queue_status,
        id,
      ]
    );

    const appointment = result.rows[0];

    if (appointment.status === "Approved") {

      const doctor = await pool.query(
        `
        SELECT
        name,
        specialization
        FROM doctors
        WHERE name=$1
        `,
        [appointment.assigned_doctor]
      );

      const doctorData = doctor.rows[0];

      await sendApprovalSms({

        phone: appointment.phone,

        patientName: appointment.full_name,

        doctorName: doctorData?.name,

        doctorDepartment: doctorData?.specialization,

        appointmentDate: appointment.appointment_date,

        appointmentTime: appointment.appointment_time,

        rendezvousNumber: appointment.rendezvous_number

      });

    }

    res.json(appointment);

  } catch (err) {

    console.log(err);

    res.status(500).json({
      message: err.message
    });

  }
};

module.exports = {
  updateAppointment
};