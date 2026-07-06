export default function QueueStats({ queue }) {

  const waiting = queue.filter(
    p => p.queue_status === "Waiting"
  ).length;

  const consultation = queue.filter(
    p => p.queue_status === "In Consultation"
  ).length;

  const completed = queue.filter(
    p => p.queue_status === "Completed"
  ).length;

  return (
    <div className="queue-stats">

      <div className="queue-card">
        <h3>{waiting}</h3>
        <p>Waiting</p>
      </div>

      <div className="queue-card">
        <h3>{consultation}</h3>
        <p>In Consultation</p>
      </div>

      <div className="queue-card">
        <h3>{completed}</h3>
        <p>Completed</p>
      </div>

    </div>
  );
}