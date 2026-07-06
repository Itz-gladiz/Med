import { CalendarCheck, ClipboardPlus, Stethoscope, UserPlus } from "lucide-react";

const activities = [
  { title: "Patient John registered", meta: "Front desk - 5 min ago", icon: UserPlus },
  { title: "Appointment booked", meta: "Cardiology - 18 min ago", icon: CalendarCheck },
  { title: "Doctor profile updated", meta: "Admin - 42 min ago", icon: Stethoscope },
  { title: "Queue number Q-028 completed", meta: "General OPD - 1 hr ago", icon: ClipboardPlus },
];

export default function RecentActivity() {
  return (
    <section className="panel-card activity-panel">
      <div className="section-heading">
        <div>
          <span className="eyebrow">Audit trail</span>
          <h2>Recent activity</h2>
        </div>
      </div>

      <div className="activity-grid">
        {activities.map((activity) => {
          const Icon = activity.icon;

          return (
            <article key={activity.title} className="activity-item">
              <div>
                <Icon size={20} />
              </div>
              <section>
                <strong>{activity.title}</strong>
                <span>{activity.meta}</span>
              </section>
            </article>
          );
        })}
      </div>
    </section>
  );
}
