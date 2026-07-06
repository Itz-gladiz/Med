import { useEffect, useState } from "react";
import api from "../../services/api";
import { updateDoctor } from "../../services/doctorService";
import { getPatients } from "../../services/patientService";

export default function DoctorDashboard() {
  const [doctor, setDoctor] = useState(null);
  const [patients, setPatients] = useState([]);
  const [status, setStatus] = useState("Available");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const profile = localStorage.getItem("doctorProfile");
    if (profile) {
      const parsed = JSON.parse(profile);
      setDoctor(parsed);
      setStatus(parsed.status || "Available");
    }
  }, []);

  useEffect(() => {
    const filterAssignedPatients = (items, doctorId, doctorName) => {
      return items.filter((patient) => {
        const assignedName = patient.doctor || patient.assigned_doctor || "";
        const assignedId = patient.doctor_id || patient.assigned_doctor_id || "";
        return (
          (doctorName && assignedName === doctorName) ||
          (doctorId && assignedId === doctorId)
        );
      });
    };

    const loadPatients = async () => {
      if (!doctor) return;
      setLoading(true);

      const doctorId = doctor.id || doctor._id;
      const doctorName = doctor.full_name || doctor.name || doctor.email;

      try {
        if (doctorId) {
          const res = await api.get(`/patients?doctorId=${doctorId}`);
          if (Array.isArray(res.data) && res.data.length > 0) {
            setPatients(res.data);
            setLoading(false);
            return;
          }
        }

        const allPatients = await getPatients();
        setPatients(filterAssignedPatients(allPatients || [], doctorId, doctorName));
      } catch (err) {
        console.error("Failed to load assigned patients", err);
        setPatients([]);
      } finally {
        setLoading(false);
      }
    };

    loadPatients();
  }, [doctor]);

  const persistDoctorStatus = async (value) => {
    setStatus(value);
    const updated = { ...(doctor || {}), status: value };
    setDoctor(updated);
    localStorage.setItem("doctorProfile", JSON.stringify(updated));

    const id = doctor?.id || doctor?._id;
    if (id) {
      try {
        await updateDoctor(id, { status: value });
      } catch (err) {
        console.warn("Failed to update doctor status", err);
      }
    }
  };

  if (!doctor) {
    return <h2>Loading doctor profile...</h2>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1>Good Morning, {doctor.full_name || doctor.name}</h1>
          <p style={styles.subtitle}>Review the patients assigned to you and update your availability.</p>
        </div>
        <div style={styles.statusPanel}>
          <span style={styles.statusLabel}>Current status</span>
          <div style={styles.statusButtons}>
            {['Available', 'Unavailable', 'In Consultation'].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => persistDoctorStatus(option)}
                style={{
                  ...styles.statusButton,
                  background: status === option ? '#2563eb' : 'white',
                  color: status === option ? 'white' : '#0f172a',
                  borderColor: status === option ? '#2563eb' : '#cbd5e1'
                }}
              >
                {option}
              </button>
            ))}
          </div>
          <div style={styles.currentStatus}>You are marked as: <strong>{status}</strong></div>
        </div>
      </div>

      <div style={styles.section}>
        <h2>Assigned Patients</h2>
        {loading ? (
          <p style={styles.empty}>Loading assigned patients...</p>
        ) : patients.length === 0 ? (
          <p style={styles.empty}>No patients are currently assigned to you.</p>
        ) : (
          <div style={styles.appointmentGrid}>
            {patients.map((patient) => (
              <div key={patient.id || patient._id} style={styles.appointmentCard}>
                <h3>{patient.full_name || patient.name || 'Patient'}</h3>
                <p><strong>Doctor:</strong> {patient.doctor || patient.assigned_doctor || doctor.full_name || 'You'}</p>
                <p><strong>Email:</strong> {patient.email || 'Not provided'}</p>
                <p><strong>Phone:</strong> {patient.phone || 'N/A'}</p>
                <p><strong>Address:</strong> {patient.address || 'Not provided'}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { padding: "24px", maxWidth: "1080px", margin: "0 auto" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "20px", flexWrap: "wrap" },
  subtitle: { color: "#475569", marginTop: "8px" },
  statusPanel: { display: "grid", gap: "12px", padding: "18px", borderRadius: "18px", background: "#ffffff", border: "1px solid #d1d5db", minWidth: "260px" },
  statusLabel: { fontSize: "0.9rem", color: "#64748b", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" },
  statusButtons: { display: "flex", flexWrap: "wrap", gap: "10px" },
  statusButton: { padding: "10px 16px", borderRadius: "12px", border: "1px solid #cbd5e1", cursor: "pointer", fontWeight: 700, transition: "all 0.2s ease" },
  currentStatus: { color: "#0f172a", fontSize: "0.95rem" },
  section: { marginTop: "32px" },
  empty: { color: "#64748b" },
  appointmentGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "20px" },
  appointmentCard: { padding: "22px", borderRadius: "20px", background: "#ffffff", border: "1px solid #e2e8f0", boxShadow: "0 18px 40px rgba(15, 23, 42, 0.08)" }
};
