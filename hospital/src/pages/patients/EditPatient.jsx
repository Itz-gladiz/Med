import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPatientById, updatePatient } from "../../services/patientService";
import { getDoctors } from "../../services/doctorService";

export default function EditPatient() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({});
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const loadPatient = async () => {
      try {
        const data = await getPatientById(id);
        setFormData(data || {});
      } catch (err) {
        console.error("Failed to load patient", err);
      }
    };

    const loadDoctors = async () => {
      try {
        const doctorList = await getDoctors();
        setDoctors(doctorList || []);
      } catch (err) {
        console.error("Failed to load doctors", err);
      }
    };

    loadPatient();
    loadDoctors();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        assigned_doctor: formData.doctor || formData.assigned_doctor,
      };
      await updatePatient(id, payload);
      alert("Patient updated successfully");
      navigate("/admin/patients", { replace: true });
    } catch (err) {
      console.error("Failed to update patient", err);
      alert("Failed to update patient");
    }
  };

  return (
    <div className="edit-patient-container">
      <h2>Edit Patient</h2>
      <form onSubmit={handleSubmit} className="patient-form">
        <input
          name="full_name"
          placeholder="Full Name"
          value={formData.full_name || ""}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email || ""}
          onChange={handleChange}
        />

        <select name="gender" value={formData.gender || ""} onChange={handleChange}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="date"
          name="date_of_birth"
          value={formData.date_of_birth || ""}
          onChange={handleChange}
        />

        <input
          name="phone"
          placeholder="Phone"
          value={formData.phone || ""}
          onChange={handleChange}
        />

        <textarea
          name="address"
          placeholder="Address"
          value={formData.address || ""}
          onChange={handleChange}
        />

        <select
          name="doctor"
          value={formData.doctor || formData.assigned_doctor || ""}
          onChange={handleChange}
        >
          <option value="">Assign Doctor</option>
          {doctors.map((doctor) => (
            <option key={doctor.id || doctor._id} value={doctor.full_name || doctor.name || doctor.email}>
              {doctor.full_name || doctor.name || doctor.email}
            </option>
          ))}
        </select>

        <button type="submit">Update Patient</button>
      </form>
    </div>
  );
}
