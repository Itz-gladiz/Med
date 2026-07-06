import {
  Activity,
  BarChart3,
  BrainCircuit,
  CalendarDays,
  Clock3,
  LayoutDashboard,
  LogOut,
  Settings,
  Stethoscope,
  Users,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard, path: "/" },
  { name: "Patients", icon: Users, path: "/patients" },
  { name: "Doctors", icon: Stethoscope, path: "/doctors" },
  { name: "Appointments", icon: CalendarDays, path: "/appointments" },
  { name: "Queue", icon: Clock3, path: "/queue" },
  { name: "Statistics", icon: BarChart3, path: "/statistics" },
  { name: "ML Predict", icon: BrainCircuit, path: "/ml/predict" },
  { name: "Settings", icon: Settings, path: "/settings" },
];

export default function Sidebar() {
  const { logout } = useAuth();

  return (
    <aside className="app-sidebar">
      <div className="brand-panel">
        <div className="brand-logo-slot">
          <Activity size={25} />
        </div>
        <div>
          <span>Logo area</span>
          <strong>MedQueue Pro</strong>
        </div>
      </div>

      <nav className="side-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) => `side-link ${isActive ? "active" : ""}`}
            >
              <Icon size={20} strokeWidth={2.4} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-card">
        <div className="doctor-mini-stack">
          <img
            alt="Doctor"
            src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=120&q=80"
          />
          <img
            alt="Doctor"
            src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=120&q=80"
          />
          <img
            alt="Doctor"
            src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80"
          />
        </div>
        <p>18 doctors online</p>
        <small>4 departments handling live queues</small>
      </div>

      <button onClick={logout} className="logout-link">
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
}
