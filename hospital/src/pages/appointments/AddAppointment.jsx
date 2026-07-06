import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createAppointment } from "../../services/appointmentService";

export default function AddAppointment() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    patientName: "",
    doctorName: "",
    date: "",
    time: "",
    status: "Pending",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createAppointment(form);
    navigate("/appointments");
  };

  return (
    <div>
      <h2>Add Appointment</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="patientName"
          placeholder="Patient Name"
          onChange={handleChange}
        />
        <br />

        <input
          name="doctorName"
          placeholder="Doctor Name"
          onChange={handleChange}
        />
        <br />

        <input type="date" name="date" onChange={handleChange} />
        <br />

        <input type="time" name="time" onChange={handleChange} />
        <br />

        <select name="status" onChange={handleChange}>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Cancelled">Cancelled</option>
        </select>

        <br />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}