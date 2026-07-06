import PublicNavbar from "../../components/public/PublicNavbar";

export default function Register() {
  return (
    <div className="public-container">
      <PublicNavbar />

      <div className="form">
        <h2>Create Account</h2>

        <input className="input" placeholder="Full Name" />
        <input className="input" placeholder="Email" />
        <input className="input" placeholder="Password" type="password" />

        <button className="btn btn-primary" style={{ width: "100%" }}>
          Register
        </button>
      </div>

    </div>
  );
}