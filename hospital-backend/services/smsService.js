const axios = require("axios");

const formatDate = (date) => {
  if (!date) return "Not Available";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatTime = (time) => {
  if (!time) return "Not Available";

  // PostgreSQL TIME value
  if (typeof time === "string" && time.length <= 8) {
    const [h, m] = time.split(":");
    const d = new Date();
    d.setHours(Number(h), Number(m));
    return d.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return new Date(time).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const sendApprovalSms = async ({
  phone,
  patientName,
  doctorName,
  doctorDepartment,
  appointmentDate,
  appointmentTime,
  queueNumber,
  rendezvousNumber,
  estimatedWait,
  predictedConsultation,
}) => {

  const provider = process.env.SMS_PROVIDER || "mock";

  if (!phone) {
    return { ok: false };
  }

  const predicted =
    predictedConsultation
      ? formatTime(predictedConsultation)
      : "Calculating...";

  const wait =
    estimatedWait != null
      ? `${estimatedWait} minutes`
      : "Calculating...";

  const message = `🏥 MEDCARE HOSPITAL

Dear ${patientName},

Your appointment has been APPROVED.

👨‍⚕️ Doctor:
${doctorName}

🏥 Department:
${doctorDepartment}

📅 Date:
${formatDate(appointmentDate)}

🕙 Appointment:
${formatTime(appointmentTime)}

🎟 Queue:
Q${String(queueNumber).padStart(3, "0")}

🆔 Rendezvous:
${rendezvousNumber}

⏳ Estimated Wait:
${wait}

🩺 Expected Consultation:
${predicted}

Please arrive at least 15 minutes before your appointment.

Thank you for choosing MedCare Hospital.`;

  if (provider === "mock") {

    console.log("\n================ SMS MOCK ================\n");
    console.log("To:", phone);
    console.log(message);
    console.log("\n==========================================\n");

    return {
      ok: true,
      provider,
    };
  }

  const response = await axios.post(
    process.env.SMS_API_URL,
    {
      to: phone,
      from: process.env.SMS_SENDER_ID || "MEDCARE",
      message,
      api_key: process.env.SMS_API_KEY,
    },
    {
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  return {
    ok: true,
    provider,
    response: response.data,
  };
};

module.exports = {
  sendApprovalSms,
};