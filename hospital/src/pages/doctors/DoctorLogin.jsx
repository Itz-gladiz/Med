import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginDoctor } from "../../services/doctorAuthService";

export default function DoctorLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await loginDoctor({ email, password });
      if (res.token) {
        const doctorUser = {
          id: res.doctor?.id,
          email: res.doctor?.email,
          name: res.doctor?.name || res.doctor?.full_name || "",
          token: res.token,
          role: "doctor",
        };

        localStorage.setItem("user", JSON.stringify(doctorUser));
        localStorage.setItem("doctorToken", res.token);
        localStorage.setItem("doctorProfile", JSON.stringify(res.doctor));

        navigate("/doctor/dashboard");
      } else {
        setError("Invalid credentials. Please check your email and password.");
      }
    } catch (err) {
      console.error(err);
      const message =
        err?.response?.data?.message ||
        (err?.response?.status === 401
          ? "Unauthorized: invalid doctor credentials."
          : err?.message) ||
        "Login failed";
      setError(message);
    }
  };

  return (
    <div style={styles.container}>
      <h1>Doctor Login</h1>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="email"
          placeholder="doctor@hospital.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          required
          autoComplete="email"
        />
        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
          autoComplete="current-password"
        />
        {error && <div style={styles.error}>{error}</div>}
        <button type="submit" style={styles.button}>Login</button>
      </form>
    </div>
  );
}

const styles = {
  container: { maxWidth: "400px", margin: "50px auto", textAlign: "center" },
  form: { display: "flex", flexDirection: "column", gap: "15px" },
  input: { padding: "10px", borderRadius: "6px", border: "1px solid #ccc" },
  button: { padding: "10px", borderRadius: "6px", border: "none", background: "#0f766e", color: "white", cursor: "pointer" }
};
