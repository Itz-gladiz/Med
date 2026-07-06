import Table from "./Table";
import Badge from "../common/Badge";

const QueueTable = ({ data = [], onStart, onEnd }) => {
  const columns = [
    "Queue No",
    "Rendezvous",
    "Patient",
    "Doctor",
    "Department",
    "Time",
    "Estimated Wait",
    "Predicted Time",
    "Status",
    "Actions",
  ];

  return (
    <Table
      columns={columns}
      data={data}
      renderRow={(item, index) => (
        <tr key={item.id || index} className="border-b hover:bg-slate-50">
          <td className="px-4 py-2 font-bold text-blue-600">
            {item.queue_number ? `Q${String(item.queue_number).padStart(3, "0")}` : "N/A"}
          </td>

          <td className="px-4 py-2">
            {item.rendezvous_number || "-"}
          </td>

          <td className="px-4 py-2 font-semibold">
            {item.full_name || "-"}
          </td>

          <td className="px-4 py-2">
            {item.assigned_doctor || "-"}
          </td>

          <td className="px-4 py-2">
            {item.department || "-"}
          </td>

          <td className="px-4 py-2">
            {item.appointment_time || "-"}
          </td>

          <td className="px-4 py-2">
            {item.estimated_wait_minutes ? `${item.estimated_wait_minutes} mins` : "-"}
          </td>

          <td className="px-4 py-2">
            {item.predicted_consultation_time
              ? new Date(item.predicted_consultation_time).toLocaleTimeString()
              : "-"}
          </td>

          <td className="px-4 py-2">
            <Badge
              text={item.status}
              color={
                item.status === "Waiting"
                  ? "yellow"
                  : item.status === "In Consultation"
                  ? "green"
                  : item.status === "Completed"
                  ? "blue"
                  : "gray"
              }
            />
          </td>

          <td className="px-4 py-2 flex gap-2">
            <button
              onClick={() => onStart?.(item.id)}
              className="px-2 py-1 bg-blue-600 text-white rounded"
            >
              Start
            </button>

            <button
              onClick={() => onEnd?.(item.id)}
              className="px-2 py-1 bg-green-600 text-white rounded"
            >
              End
            </button>
          </td>
        </tr>
      )}
    />
  );
};

export default QueueTable;
