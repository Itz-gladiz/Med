import { CalendarCheck, CalendarPlus, Clock3, Search, Stethoscope } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteAppointment, getAppointments } from "../../services/appointmentService";
import AppointmentTable from "../../components/tables/AppointmentTable";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    let active = true;

    const loadData = async () => {
      const data = await getAppointments();
      if (active) setAppointments(data);
    };

    loadData();
    return () => {
      active = false;
    };
  }, []);

  const handleDelete = async (id) => {
    await deleteAppointment(id);
    setAppointments((current) => current.filter((appointment) => appointment.id !== id));
  };

  return (
    <div className="resource-page">
      <section className="resource-hero appointments">
        <div className="resource-copy">
          <span className="eyebrow">Clinical schedule</span>
          <h1>Appointments arranged around patient flow.</h1>
          <p>Review bookings, check-ins, pending visits, and doctor schedules from a cleaner workspace.</p>
          <Link to="/appointments/add" className="primary-action">
            <CalendarPlus size={18} />
            Add Appointment
          </Link>
        </div>

        <div className="appointment-photo">
          <img
            alt="Doctor checking appointment"
            src="https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=900&q=80"
          />
        </div>
      </section>

      <div className="resource-stats">
        <MiniStat icon={CalendarCheck} label="Today" value={appointments.length || 45} />
        <MiniStat icon={Clock3} label="Pending" value="8" />
        <MiniStat icon={Stethoscope} label="Doctors booked" value="12" />
        <MiniStat icon={CalendarPlus} label="New slots" value="16" />
      </div>

      <section className="data-panel">
        <div className="data-toolbar">
          <div>
            <span className="eyebrow">Schedule table</span>
            <h2>Appointment list</h2>
          </div>
          <label className="inline-search">
            <Search size={18} />
            <input placeholder="Search appointments..." />
          </label>
        </div>

        {/* Reusable table component */}
        <AppointmentTable appointments={appointments} onDelete={handleDelete} />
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
