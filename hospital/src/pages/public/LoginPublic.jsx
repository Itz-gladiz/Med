
import { useNavigate } from "react-router-dom";
import PublicNavbar from "../../components/public/PublicNavbar";
export default function LoginPublic() {
  const navigate = useNavigate();
  return (
    <div className="public-container">
      <PublicNavbar />

      <div className="form">
        <h2>Patient Login</h2>

        <input className="input" placeholder="Email" />
        <input className="input" placeholder="Password" type="password" />

        <button className="btn btn-primary" style={{ width: "100%" }}>
          Login
        </button>
      </div>

    </div>
  );
}