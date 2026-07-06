import { useEffect, useState } from "react";
import api from "../../services/api";

export default function DatasetPreview() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await api.get("/dataset/sample");
      setData(res.data);
    };

    fetchData();
  }, []);

  return (
    <div>
      <h2>📁 Dataset Preview</h2>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Arrival</th>
            <th>Day</th>
            <th>Department</th>
            <th>Queue</th>
            <th>Doctors</th>
            <th>Wait Time</th>
          </tr>
        </thead>

        <tbody>
          {data.map((row, index) => (
            <tr key={index}>
              <td>{row.arrival_time}</td>
              <td>{row.day}</td>
              <td>{row.department}</td>
              <td>{row.queue_length}</td>
              <td>{row.available_doctors}</td>
              <td>{row.waiting_time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}