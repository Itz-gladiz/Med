import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  // Store user info in localStorage after login (admin or doctor)
  const user = JSON.parse(localStorage.getItem("user"));

  // If no user or no token → redirect to correct login page
  if (!user || !user.token) {
    return <Navigate to={role === "doctor" ? "/doctor-login" : "/admin-login"} replace />;
  }

  // If role mismatch → redirect to home (or deny access)
  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}
