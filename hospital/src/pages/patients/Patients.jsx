
import { ClipboardPlus, HeartPulse, Plus, Search, ShieldCheck, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PatientTable from "../../components/tables/PatientTable.jsx";
import { deletePatient, getPatients } from "../../services/patientService.js";

export default function Patients() {
  const [patients, setPatients] = useState([]);
  const navigate = useNavigate();

 useEffect(() => {
  const fetchPatients = async () => {
    const data = await getPatients();
    setPatients(data);
  };
  fetchPatients();
}, []);


  const handleDelete = async (id) => {
    await deletePatient(id);
    setPatients((current) => current.filter((patient) => patient.id !== id));
  };

const handleEdit = (patient) => {
  navigate(`/admin/patients/edit/${patient.id}`);
};

  return (
    <div className="resource-page">
      <section className="resource-hero patients">
        <div className="resource-copy">
          <span className="eyebrow">Patient records</span>
          <h1>Patient registry built for fast front-desk work.</h1>
          <p>Search, register, and manage patient details with a clearer clinical layout.</p>
          <button onClick={() => navigate("/admin/patients/add")} className="primary-action">
            <Plus size={18} />
            Add Patient
          </button>
        </div>

        <div className="resource-photo">
          <img
            alt="Patient support desk"
            src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=900&q=80"
          />
        </div>
      </section>

      <div className="resource-stats">
        <MiniStat icon={Users} label="Total patients" value={patients.length || 120} />
        <MiniStat icon={HeartPulse} label="Active today" value="31" />
        <MiniStat icon={ClipboardPlus} label="New records" value="12" />
        <MiniStat icon={ShieldCheck} label="Verified files" value="96%" />
      </div>

      <section className="data-panel">
        <div className="data-toolbar">
          <div>
            <span className="eyebrow">Records table</span>
            <h2>Patient list</h2>
          </div>
          <label className="inline-search">
            <Search size={18} />
            <input placeholder="Search patients..." />
          </label>
        </div>

        <PatientTable patients={patients} onEdit={handleEdit} onDelete={handleDelete} />
      </section>
    </div>
  );
}

function MiniStat({ icon: Icon, label, value }) {
  return (
    <article className="mini-stat">
      <div>
        <Icon size={21} />
      </div>
      <section>
        <span>{label}</span>
        <strong>{value}</strong>
      </section>
    </article>
  );
}
