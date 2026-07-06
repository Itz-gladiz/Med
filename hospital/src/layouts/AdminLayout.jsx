import { Outlet, NavLink } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="admin-layout" style={{ display: "flex", minHeight: "100vh" }}>

      {/* SIDEBAR */}
      <aside
        style={{
          width: "240px",
          background: "#0f172a",
          color: "white",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "20px"
        }}
      >
        <h2 style={{ fontSize: "18px", fontWeight: "bold" }}>
          🏥 Hospital Admin
        </h2>

        <nav style={{ display: "flex", flexDirection: "column", gap: "10px" }}>

          {/* DASHBOARD */}
          <NavLink to="/admin" end
            style={({ isActive }) => ({
              padding: "10px",
              borderRadius: "8px",
              background: isActive ? "#1d4ed8" : "transparent",
              color: "white",
              textDecoration: "none"
            })}
          >
            Dashboard
          </NavLink>

          {/* CORE MANAGEMENT */}
          <p style={{ marginTop: "10px", fontSize: "12px", opacity: 0.6 }}>
            MANAGEMENT
          </p>

          <NavLink to="/admin/patients"
            style={({ isActive }) => ({
              padding: "10px",
              borderRadius: "8px",
              background: isActive ? "#1d4ed8" : "transparent",
              color: "white",
              textDecoration: "none"
            })}
          >
            Patients
          </NavLink>

          <NavLink to="/admin/doctors"
            style={({ isActive }) => ({
              padding: "10px",
              borderRadius: "8px",
              background: isActive ? "#1d4ed8" : "transparent",
              color: "white",
              textDecoration: "none"
            })}
          >
            Doctors
          </NavLink>

          <NavLink to="/admin/appointments"
            style={({ isActive }) => ({
              padding: "10px",
              borderRadius: "8px",
              background: isActive ? "#1d4ed8" : "transparent",
              color: "white",
              textDecoration: "none"
            })}
          >
            Appointments
          </NavLink>

          <NavLink to="/admin/queue"
            style={({ isActive }) => ({
              padding: "10px",
              borderRadius: "8px",
              background: isActive ? "#1d4ed8" : "transparent",
              color: "white",
              textDecoration: "none"
            })}
          >
            Queue
          </NavLink>

          <NavLink to="/admin/statistics"
            style={({ isActive }) => ({
              padding: "10px",
              borderRadius: "8px",
              background: isActive ? "#1d4ed8" : "transparent",
              color: "white",
              textDecoration: "none"
            })}
          >
            Statistics
          </NavLink>

          <NavLink to="/admin/settings"
            style={({ isActive }) => ({
              padding: "10px",
              borderRadius: "8px",
              background: isActive ? "#1d4ed8" : "transparent",
              color: "white",
              textDecoration: "none"
            })}
          >
            Settings
          </NavLink>

        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main
        style={{
          flex: 1,
          padding: "20px",
          background: "#f1f5f9"
        }}
      >
        <Outlet />
      </main>

    </div>
  );
}