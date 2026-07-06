import {
  ArrowUpRight,
  CalendarDays,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import PeakHoursChart from "../../components/dashboard/PeakHoursChart.jsx";
import QueueOverview from "../../components/dashboard/QueueOverview.jsx";
import RecentActivity from "../../components/dashboard/RecentActivity.jsx";
import StatsCards from "../../components/dashboard/StatsCards.jsx";

const doctors = [
  {
    name: "Dr. Samuel Etame",
    dept: "Cardiology",
    status: "Available",
    img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=240&q=80",
  },
  {
    name: "Dr. Helen Muna",
    dept: "Pediatrics",
    status: "In consult",
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=240&q=80",
  },
  {
    name: "Dr. Peter Sone",
    dept: "Dental",
    status: "Available",
    img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=240&q=80",
  },
];

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <section className="dashboard-hero">
        <div className="hero-copy">
          <span className="eyebrow">Today overview</span>
          <h1>Hospital operations, arranged for faster patient flow.</h1>
          <p>
            Monitor the queue, doctors on duty, appointments, and department load without jumping between screens.
          </p>
          <div className="hero-actions">
            <button>
              <CalendarDays size={18} />
              New appointment
            </button>
            <button className="secondary">
              <Users size={18} />
              Register patient
            </button>
          </div>
        </div>

        <div className="hero-photo-card">
          <img
            alt="Hospital clinical team"
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80"
          />
          <div className="photo-overlay">
            <div>
              <HeartPulse size={20} />
              <strong>Live OPD</strong>
            </div>
            <span>31 patients checked in</span>
          </div>
        </div>
      </section>

      <StatsCards />

      <section className="dashboard-grid">
        <QueueOverview />
        <div className="doctor-panel">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Care team</span>
              <h2>Doctors on duty</h2>
            </div>
            <Stethoscope size={24} />
          </div>

          <div className="doctor-list">
            {doctors.map((doctor) => (
              <article key={doctor.name} className="doctor-row">
                <img alt={doctor.name} src={doctor.img} />
                <div>
                  <strong>{doctor.name}</strong>
                  <span>{doctor.dept}</span>
                </div>
                <em>{doctor.status}</em>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="dashboard-grid wide-left">
        <PeakHoursChart />
        <div className="quality-card">
          <div className="quality-icon">
            <ShieldCheck size={28} />
          </div>
          <span className="eyebrow">Quality signal</span>
          <h2>Average waiting time is down 18%</h2>
          <p>
            Cardiology and General OPD are clearing patients faster than last week. Keep one extra doctor available at 10 AM.
          </p>
          <button>
            View report
            <ArrowUpRight size={17} />
          </button>
        </div>
      </section>

      <RecentActivity />
    </div>
  );
}
