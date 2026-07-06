import PublicNavbar from "../../components/public/PublicNavbar";
import { useState } from "react";
import api from "../../services/api";

export default function BookAppointment() {
  const [form, setForm] = useState({
    full_name: "",
    phone: "",
    doctor_type: "",
    department: "",
    date: "",
    time: "",
    reason: ""
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      full_name: form.full_name,
      phone: form.phone,
      doctor_type: form.doctor_type,
      department: form.department,
      date: form.date,
      time: form.time,
      reason: form.reason,
      status: "Pending"
    };

    console.log("Sending:", payload);

    try {
      await api.post("/appointments", payload);

      setSuccess(true);

      setForm({
        full_name: "",
        phone: "",
        doctor_type: "",
        department: "",
        date: "",
        time: "",
        reason: ""
      });

      setTimeout(() => {
        setSuccess(false);
      }, 4000);
    } catch (err) {
      console.error(err.response?.data || err);
      alert(err.response?.data?.error || "Booking failed");
    }
  };

  return (
    <div className="public-container">
      <PublicNavbar />

      <div className="form">
        {success && (
          <div className="success-banner">
            Appointment submitted successfully.
          </div>
        )}

        <h2>Book Appointment</h2>

        <form onSubmit={handleSubmit}>
          <input
            className="input"
            name="full_name"
            placeholder="Full Name"
            value={form.full_name}
            onChange={handleChange}
            required
          />

          <input
            className="input"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <select
            className="input"
            name="doctor_type"
            value={form.doctor_type}
            onChange={handleChange}
            required
          >
            <option value="">Select Doctor Type</option>
            <option>General Practitioner</option>
            <option>Cardiologist</option>
            <option>Dermatologist</option>
            <option>Pediatrician</option>
            <option>Orthopedic</option>
            <option>Gynecologist</option>
            <option>Neurologist</option>
          </select>

          <input
            className="input"
            name="department"
            placeholder="Department"
            value={form.department}
            onChange={handleChange}
            required
          />

          <input
            className="input"
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />

          <input
            className="input"
            type="time"
            name="time"
            value={form.time}
            onChange={handleChange}
            required
          />

          <textarea
            className="input"
            name="reason"
            placeholder="Reason for visit"
            value={form.reason}
            onChange={handleChange}
            required
          />

          <button className="btn btn-primary">
            Submit Appointment
          </button>
        </form>
      </div>
    </div>
  );
}
