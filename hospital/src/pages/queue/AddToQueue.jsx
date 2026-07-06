import { useState } from "react";
import { addToQueue } from "../../services/queueService.js";

export default function AddToQueue() {
  const [patientId, setPatientId] = useState("");
  const [department, setDepartment] = useState("");

  const handleSubmit = async () => {
    await addToQueue({
      patient_id: patientId,
      department,
    });

    alert("Patient added to queue");
  };

  return (
    <div>
      <h2>Add to Queue</h2>

      <input
        placeholder="Patient ID"
        onChange={(e) => setPatientId(e.target.value)}
      />

      <br />

      <input
        placeholder="Department"
        onChange={(e) => setDepartment(e.target.value)}
      />

      <br />

      <button onClick={handleSubmit}>
        Add Patient
      </button>
    </div>
  );
}