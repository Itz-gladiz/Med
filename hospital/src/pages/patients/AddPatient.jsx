import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createPatient } from "../../services/patientService";
import { getDoctors } from "../../services/doctorService";

export default function AddPatient() {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    role: "patient", // default role
    gender: "",
    date_of_birth: "",
    phone: "",
    address: "",
    doctor: "",
  });

  useEffect(() => {
    const loadDoctors = async () => {
      try {
        const doctorList = await getDoctors();
        setDoctors(doctorList || []);
      } catch (err) {
        console.error("Failed to load doctors", err);
      }
    };

    loadDoctors();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...form,
        assigned_doctor: form.doctor,
      };

      await createPatient(payload); // backend will insert into users, then patients
      alert("Patient added successfully");

      // redirect to patients list
      navigate("/admin/patients", { replace: true });
    } catch (err) {
      console.error("Failed to add patient", err);
      alert("Failed to add patient");
    }
  };

  return (
    <div className="add-patient-container">
      <h2>Add Patient</h2>

      <form onSubmit={handleSubmit} className="patient-form">
        <input
          name="full_name"
          placeholder="Full Name"
          value={form.full_name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

      
        <select
          name="gender"
          value={form.gender}
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="date"
          name="date_of_birth"
          value={form.date_of_birth}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
        />

        <textarea
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
        />

        <select
          name="doctor"
          value={form.doctor}
          onChange={handleChange}
        >
          <option value="">Select Doctor</option>
          {doctors.map((doctor) => (
            <option key={doctor.id || doctor._id} value={doctor.full_name || doctor.name || doctor.email}>
              {doctor.full_name || doctor.name || doctor.email}
            </option>
          ))}
        </select>

        <button type="submit">Save Patient</button>
      </form>
    </div>
  );
}
