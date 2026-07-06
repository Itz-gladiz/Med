import { Clock3, ListPlus, Plus, RadioTower, UserCheck } from "lucide-react";
import { useEffect, useState } from "react";
import QueueTable from "../../components/tables/QueueTable.jsx";
import { getQueue, updateQueue } from "../../services/queueService.js";

export default function Queue() {
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadQueue = async () => {
    try {
      setLoading(true);
      const data = await getQueue();

      console.log("QUEUE DATA:", data); // 🔥 DEBUG

      setQueue(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log("Queue error:", err);
      setQueue([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQueue();

    // 🔥 AUTO REFRESH every 5 seconds (important for live queue)
    const interval = setInterval(() => {
      loadQueue();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const handleStart = async (id) => {
    try {
      await updateQueue(id, {
        queue_status: "In Consultation",
      });

      loadQueue(); // 🔥 refresh UI
    } catch (err) {
      console.log(err);
    }
  };

  const handleEnd = async (id) => {
    try {
      await updateQueue(id, {
        queue_status: "Completed",
      });

      loadQueue(); // 🔥 refresh UI
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="resource-page">

      <section className="resource-hero queue">
        <div className="resource-copy">
          <span className="eyebrow">Live queue</span>
          <h1>Patient flow management system</h1>
          <p>Track approved appointments in real time</p>
        </div>

        <button className="primary-action">
          <Plus size={18} />
          Refresh Queue
        </button>
      </section>

      {/* STATS (temporary static, we can make dynamic later) */}
      <div className="resource-stats">
        <MiniStat icon={Clock3} label="Waiting" value={queue.filter(q => q.queue_status === "Waiting").length} />
        <MiniStat icon={RadioTower} label="Serving" value={queue.filter(q => q.queue_status === "In Consultation").length} />
        <MiniStat icon={UserCheck} label="Completed" value={queue.filter(q => q.queue_status === "Completed").length} />
        <MiniStat icon={ListPlus} label="Total" value={queue.length} />
      </div>

      {/* TABLE */}
      <section className="data-panel">

        <div className="data-toolbar">
          <h2>Patient Queue</h2>
        </div>

        {loading ? (
          <p>Loading queue...</p>
        ) : queue.length === 0 ? (
          <p>No approved appointments Scheduled for Today</p>
        ) : (
          <QueueTable
            data={queue}
            onStart={handleStart}
            onEnd={handleEnd}
          />
        )}

      </section>
    </div>
  );
}

function MiniStat({ icon: Icon, label, value }) {
  return (
    <article className="mini-stat">
      <Icon size={20} />
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </article>
  );
}