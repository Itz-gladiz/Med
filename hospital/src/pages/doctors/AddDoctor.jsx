// External libraries
import { useNavigate } from "react-router-dom";

// Internal components & services
import DoctorForm from "../../components/forms/DoctorForm.jsx";
import { createDoctor } from "../../services/doctorService.js";

export default function AddDoctor() {
  const navigate = useNavigate();

  // Handle form submission
  const handleSubmit = async (data) => {
    try {
      await createDoctor(data);
      alert("Doctor added successfully");
      navigate("/doctors");
    } catch {
      alert("Error adding doctor");
    }
  };

  return (
    <div className="resource-page">
      <section className="resource-hero">
        <h2>Add Doctor</h2>
        <p>Fill out the form below to add a new doctor to the directory.</p>
      </section>

      <section className="data-panel">
        <DoctorForm onSubmit={handleSubmit} />
      </section>
    </div>
  );
}
