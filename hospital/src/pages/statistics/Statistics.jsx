import { Activity, BarChart3, CalendarDays, Clock3, TrendingUp, Users } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Statistics() {
  const [stats, setStats] = useState({
    totalPatients: 0,
    avgWaitingTime: 0,
    peakHour: "",
    totalAppointments: 0,
    departmentLoad: [],
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/statistics");
        setStats(res.data);
      } catch {
        setStats({
          totalPatients: 240,
          avgWaitingTime: 32,
          peakHour: "10:00 - 11:00",
          totalAppointments: 180,
          departmentLoad: [
            { name: "General", value: 40 },
            { name: "Dental", value: 25 },
            { name: "Pediatrics", value: 35 },
            { name: "Cardiology", value: 62 },
          ],
        });
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="resource-page">
      <section className="resource-hero statistics">
        <div className="resource-copy">
          <span className="eyebrow">Analytics</span>
          <h1>Hospital statistics with clearer operational signals.</h1>
          <p>Track load, wait time, bookings, and department activity with a visual report layout.</p>
        </div>

        <div className="analytics-visual">
          <TrendingUp size={34} />
          <strong>18% faster flow</strong>
          <span>Compared with last week</span>
        </div>
      </section>

      <div className="resource-stats">
        <MiniStat icon={Users} label="Total Patients" value={stats.totalPatients} />
        <MiniStat icon={Clock3} label="Avg Waiting" value={`${stats.avgWaitingTime}m`} />
        <MiniStat icon={Activity} label="Peak Hour" value={stats.peakHour} />
        <MiniStat icon={CalendarDays} label="Appointments" value={stats.totalAppointments} />
      </div>

      <section className="data-panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Department performance</span>
            <h2>Department load</h2>
          </div>
          <BarChart3 size={26} />
        </div>

        <div className="department-load-grid">
          {stats.departmentLoad.map((dept) => (
            <article key={dept.name} className="department-load-card">
              <div>
                <strong>{dept.name}</strong>
                <span>{dept.value}% capacity</span>
              </div>
              <div className="progress-track">
                <div style={{ width: `${dept.value}%` }} />
              </div>
            </article>
          ))}
        </div>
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
