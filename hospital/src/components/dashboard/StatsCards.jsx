import { CalendarDays, Clock3, HeartPulse, Stethoscope } from "lucide-react";

const stats = [
  { label: "Patients checked in", value: "120", note: "+12 today", icon: HeartPulse, accent: "blue" },
  { label: "Doctors active", value: "18", note: "14 available", icon: Stethoscope, accent: "green" },
  { label: "Appointments", value: "45", note: "8 pending", icon: CalendarDays, accent: "amber" },
  { label: "Average wait", value: "24m", note: "-6m this week", icon: Clock3, accent: "red" },
];

export default function StatsCards() {
  return (
    <div className="stats-grid">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <article key={stat.label} className={`metric-card ${stat.accent}`}>
            <div className="metric-icon">
              <Icon size={24} />
            </div>
            <div>
              <p>{stat.label}</p>
              <h3>{stat.value}</h3>
              <span>{stat.note}</span>
            </div>
          </article>
        );
      })}
    </div>
  );
}
