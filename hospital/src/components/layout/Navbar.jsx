import { Bell, CalendarCheck, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function Navbar() {
  const { user, previewAsAdmin } = useAuth();

  return (
    <header className="app-topbar">
      <div>
        <p className="topbar-kicker">Hospital Queue Management System</p>
        <h2>Clinical Operations</h2>
      </div>

      <div className="topbar-actions">
        <label className="search-box">
          <Search size={18} />
          <input placeholder="Search patient, doctor, queue ID..." />
        </label>

        <button className="icon-btn" title="Today">
          <CalendarCheck size={19} />
        </button>

        <button className="icon-btn" title="Notifications">
          <Bell size={19} />
        </button>

        {user ? (
          <div className="profile-chip">
            <img
              alt={user.name}
              src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=120&q=80"
            />
            <div>
              <strong>{user.name}</strong>
              <span>{user.role || "Admin"}</span>
            </div>
          </div>
        ) : (
          <div className="auth-actions">
            <button onClick={previewAsAdmin}>Preview UI</button>
            <Link to="/login">Login</Link>
          </div>
        )}
      </div>
    </header>
  );
}
