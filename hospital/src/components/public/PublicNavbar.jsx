import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function PublicNavbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>🏥 MedCare</div>

      <div style={styles.links}>
        <Link to="/">Home</Link>
        <Link to="/book">Book Appointment</Link>

        {/* ✅ Dropdown for Login */}
        <div style={styles.dropdown}>
          <button
            onClick={() => setOpen(!open)}
            style={styles.loginBtn}
          >
            Login ▾
          </button>
          {open && (
            <div style={styles.dropdownMenu}>
              <button
                onClick={() => navigate("/admin-login")}
                style={styles.dropdownItem}
              >
                Admin Login
              </button>
              <button
                onClick={() => navigate("/doctor-login")}
                style={styles.dropdownItem}
              >
                Doctor Login
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    background: "#0f766e",
    color: "white",
    alignItems: "center",
  },
  logo: {
    fontWeight: "bold",
    fontSize: "20px",
  },
  links: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  dropdown: {
    position: "relative",
  },
  loginBtn: {
    padding: "8px 12px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    background: "#facc15",
    color: "#000",
  },
  dropdownMenu: {
    position: "absolute",
    top: "100%",
    left: 0,
    background: "white",
    color: "black",
    borderRadius: "6px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
    marginTop: "5px",
    display: "flex",
    flexDirection: "column",
    minWidth: "150px",
    zIndex: 10,
  },
  dropdownItem: {
    padding: "10px",
    border: "none",
    background: "transparent",
    textAlign: "left",
    cursor: "pointer",
  },
};
