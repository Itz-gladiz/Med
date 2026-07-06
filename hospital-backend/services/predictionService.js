const pool = require("../config/db");

const predictConsultationTime = async (appointmentId) => {
  // Get appointment
  const appointmentResult = await pool.query(
    `
    SELECT *
    FROM appointments
    WHERE id = $1
    `,
    [appointmentId]
  );

  if (appointmentResult.rows.length === 0) {
    return null;
  }

  const patient = appointmentResult.rows[0];

  // Count patients ahead
  const aheadResult = await pool.query(
    `
    SELECT COUNT(*) AS total
    FROM appointments
    WHERE
        queue_number < $1
        AND status='Waiting'
    `,
    [patient.queue_number]
  );

  const patientsAhead = Number(aheadResult.rows[0].total);

  // Average consultation duration
  const averageMinutes = 12;

  const estimatedWait = patientsAhead * averageMinutes;

  // Predict consultation time
  const predictedTime = new Date();

  predictedTime.setMinutes(
    predictedTime.getMinutes() + estimatedWait
  );

  // Save prediction
  await pool.query(
    `
    UPDATE appointments
    SET
        estimated_wait_minutes=$1,
        predicted_consultation_time=$2
    WHERE id=$3
    `,
    [
      estimatedWait,
      predictedTime,
      appointmentId
    ]
  );

  return {
    estimatedWait,
    predictedTime
  };
};

module.exports = {
  predictConsultationTime
};