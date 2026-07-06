import { useState } from "react";
import { predictWaitingTime } from "../../services/predictionService";

export default function Prediction() {
  const [form, setForm] = useState({
    arrival_time: "",
    day: "",
    department: "",
    queue_length: "",
    avg_consultation: "",
    available_doctors: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePredict = async () => {
    setLoading(true);
    try {
      const data = await predictWaitingTime(form);
      setResult(data.predicted_waiting_time);
    } catch (error) {
      console.log(error);
    }
    setLoading(false);
  };

  return (
    <div>
      <h2>🧠 Waiting Time Prediction</h2>

      <div style={{ display: "grid", gap: "10px", maxWidth: "400px" }}>
        <input name="arrival_time" placeholder="Arrival Time (e.g 09:30)" onChange={handleChange} />
        <input name="day" placeholder="Day (Monday)" onChange={handleChange} />
        <input name="department" placeholder="Department" onChange={handleChange} />
        <input name="queue_length" placeholder="Queue Length" onChange={handleChange} />
        <input name="avg_consultation" placeholder="Avg Consultation Time" onChange={handleChange} />
        <input name="available_doctors" placeholder="Available Doctors" onChange={handleChange} />

        <button onClick={handlePredict}>
          {loading ? "Predicting..." : "Predict Waiting Time"}
        </button>
      </div>

      {result && (
        <div style={{ marginTop: "20px", padding: "15px", background: "#e0f2fe" }}>
          <h3>Estimated Waiting Time:</h3>
          <h1>{result} minutes</h1>
        </div>
      )}
    </div>
  );
}