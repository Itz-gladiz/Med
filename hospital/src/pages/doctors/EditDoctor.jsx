// External libraries
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

// Internal components & services
import DoctorForm from "../../components/forms/DoctorForm.jsx";
import { getDoctor, updateDoctor } from "../../services/doctorService.js";

export default function EditDoctor() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);

  // Fetch doctor by ID
  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const data = await getDoctor(id);
        setDoctor(data);
      } catch {
        alert("Error loading doctor details");
      }
    };

    fetchDoctor();
  }, [id]);

  // Handle form submission
  const handleSubmit = async (data) => {
    try {
      await updateDoctor(id, data);
      alert("Doctor updated successfully");
      navigate("/doctors");
    } catch {
      alert("Error updating doctor");
    }
  };

  if (!doctor) return <p>Loading...</p>;

  return (
    <div className="resource-page">
      <section className="resource-hero">
        <h2>Edit Doctor</h2>
        <p>Update the doctor’s information below.</p>
      </section>

      <section className="data-panel">
        <DoctorForm initialData={doctor} onSubmit={handleSubmit} />
      </section>
    </div>
  );
}
