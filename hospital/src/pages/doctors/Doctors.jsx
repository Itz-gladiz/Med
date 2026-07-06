// =======================
// External libraries
// =======================
import { useEffect, useState } from "react";
import { Plus, Search, Stethoscope, UserCheck, UsersRound, Workflow } from "lucide-react";
import { useNavigate } from "react-router-dom";

// =======================
// Internal components & services
// =======================
import DoctorTable from "../../components/tables/DoctorTable.jsx";
import { getDoctors } from "../../services/doctorService.js";

// =======================
// Helper components
// =======================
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

// =======================
// Main Doctors page
// =======================
export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  // Fetch doctors from API
  const fetchDoctors = async () => {
    try {
      const data = await getDoctors();
      setDoctors(data);
    } catch (err) {
      console.error("Failed to load doctors:", err);
      setDoctors([]);
    }
  };

  // Load doctors on mount
  useEffect(() => {
    let active = true;

    const loadDoctors = async () => {
      try {
        const data = await getDoctors();
        if (active) setDoctors(data);
      } catch (err) {
        console.error("Failed to load doctors:", err);
        if (active) setDoctors([]);
      }
    };

    loadDoctors();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="resource-page">
      {/* ======================= Hero Section ======================= */}
      <section className="resource-hero doctors">
        <div className="resource-copy">
          <span className="eyebrow">Care team</span>
          <h1>Doctor directory with availability at a glance.</h1>
          <p>Manage specialists, shifts, departments, and consultation status in one place.</p>
          <button
            onClick={() => navigate("/admin/doctors/add")}
            className="primary-action"
          >
            <Plus size={18} />
            Add Doctor
          </button>
        </div>

        <div className="doctor-photo-wall">
          {[
            "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=280&q=80",
            "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=280&q=80",
            "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=280&q=80",
          ].map((photo) => (
            <img key={photo} alt="Doctor profile" src={photo} />
          ))}
        </div>
      </section>

      {/* ======================= Stats Section ======================= */}
      <div className="resource-stats">
        <MiniStat icon={Stethoscope} label="Doctors" value={doctors.length || 18} />
        <MiniStat icon={UserCheck} label="Available" value="14" />
        <MiniStat icon={Workflow} label="Departments" value="8" />
        <MiniStat icon={UsersRound} label="On shift" value="22" />
      </div>

      {/* ======================= Data Panel ======================= */}
      <section className="data-panel">
        <div className="data-toolbar">
          <div>
            <span className="eyebrow">Clinical staff</span>
            <h2>Doctor list</h2>
          </div>
          <label className="inline-search">
            <Search size={18} />
            <input placeholder="Search doctors..." />
          </label>
        </div>

        <DoctorTable doctors={doctors} refresh={fetchDoctors} />
      </section>
    </div>
  );
}
