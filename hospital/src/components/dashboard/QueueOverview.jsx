import { CircleDot, Clock3, UserCheck } from "lucide-react";

const rows = [
  { label: "Waiting patients", value: 10, percent: "68%", icon: Clock3 },
  { label: "Currently serving", value: 3, percent: "32%", icon: CircleDot },
  { label: "Completed today", value: 28, percent: "82%", icon: UserCheck },
];

export default function QueueOverview() {
  return (
    <section className="panel-card queue-panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Patient flow</span>
          <h2>Queue overview</h2>
        </div>
        <strong className="live-pill">Open</strong>
      </div>

      <div className="queue-list">
        {rows.map((row) => {
          const Icon = row.icon;

          return (
            <div key={row.label} className="queue-row">
              <div className="queue-row-top">
                <span>
                  <Icon size={18} />
                  {row.label}
                </span>
                <strong>{row.value}</strong>
              </div>
              <div className="progress-track">
                <div style={{ width: row.percent }} />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
