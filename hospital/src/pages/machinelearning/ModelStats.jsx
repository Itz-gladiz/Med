import { useEffect, useState } from "react";
import { getModelStats } from "../../services/predictionService";

export default function ModelStats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      const data = await getModelStats();
      setStats(data);
    };

    fetchStats();
  }, []);

  return (
    <div>
      <h2>📊 Model Performance</h2>

      {!stats ? (
        <p>Loading...</p>
      ) : (
        <div style={{ display: "grid", gap: "10px" }}>
          <div>Accuracy: {stats.accuracy}%</div>
          <div>MAE: {stats.mae}</div>
          <div>RMSE: {stats.rmse}</div>
          <div>Training Data Size: {stats.dataset_size}</div>
        </div>
      )}
    </div>
  );
}