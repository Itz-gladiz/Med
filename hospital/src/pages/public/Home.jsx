import { useNavigate } from "react-router-dom";
import PublicNavbar from "../../components/public/PublicNavbar";
import * as THREE from "three";

const features = [
  {
    title: "Instant appointment booking",
    description: "Reserve care in seconds with live doctor availability, confirmation alerts, and patient-friendly scheduling."
  },
  {
    title: "Smart queue management",
    description: "Reduce waiting room congestion with real-time queue status and priority updates."
  },
  {
    title: "Connected care teams",
    description: "Keep doctors, reception, and clinical staff aligned on patient flow and appointment status."
  },
  {
    title: "Hospital performance insights",
    description: "Track service quality, resource utilization, and patient satisfaction from one clear dashboard."
  }
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="public-container synthetic-clinic">
      <PublicNavbar />

      {/* Floating syringe visuals */}
      <div className="floating-injections">
        <img src="/assets/syringe1.png" alt="Floating syringe" className="syringe syringe-1" />
        <img src="/assets/syringe2.png" alt="Floating syringe" className="syringe syringe-2" />
        <img src="/assets/syringe3.png" alt="Floating syringe" className="syringe syringe-3" />
      </div>

      <section className="hero">
        <div className="hero-text">
          <span className="eyebrow">Hospital experience reimagined</span>
          <h1>Healthcare operations built for faster care and better patient journeys.</h1>
          <p>
            Streamline appointments, manage doctors, and reduce waiting room delays with a modern hospital dashboard designed for staff and patients.
          </p>

          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => navigate("/book")}>
              Book Appointment
            </button>
            <button className="btn btn-outline" onClick={() => navigate("/admin-login")}>
              Admin Portal
            </button>
          </div>

          <div className="hero-note">
            Trusted by hospitals that want stronger coordination, better patient flow, and a calm healthcare brand.
          </div>
        </div>

        <img
          src="https://images.unsplash.com/photo-1580281657527-47f249e8f0a4?auto=format&fit=crop&w=900&q=80"
          alt="Hospital staff collaborating"
          className="hero-image"
        />
      </section>

      <section className="feature-grid">
        {features.map((feature) => (
          <article key={feature.title} className="feature-card">
            <strong>{feature.title}</strong>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
