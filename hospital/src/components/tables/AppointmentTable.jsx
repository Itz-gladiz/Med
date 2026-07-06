import { Pencil, Trash2, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import Badge from "../common/Badge";

export default function AppointmentTable({ appointments, onDelete }) {
  const badgeColor = (status) => {
    switch (status) {
      case "Approved":
      case "Confirmed":
        return "green";
      case "Pending":
        return "yellow";
      case "Rejected":
      case "Cancelled":
        return "red";
      default:
        return "gray";
    }
  };

  return (
    <div className="appointment-table-card">
      <table className="appointment-table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Time</th>
            <th>Rendezvous No.</th>
            <th>Status</th>
            <th width="160">Actions</th>
          </tr>
        </thead>

        <tbody>
          {appointments.length === 0 && (
            <tr>
              <td colSpan="9" className="empty-row">
                No appointments found.
              </td>
            </tr>
          )}

          {appointments.map((appointment) => (
            <tr key={appointment.id}>
              <td>
                <div className="patient-info">
                  <div className="avatar">
                    <UserRound size={18} />
                  </div>
                  <div>
                    <strong>{appointment.full_name}</strong>
                    <small>ID #{appointment.id}</small>
                  </div>
                </div>
              </td>

              <td>{appointment.phone}</td>
              <td>{appointment.department}</td>
              <td>
                {appointment.assigned_doctor || (
                  <span className="unassigned">Unassigned</span>
                )}
              </td>
              <td>{appointment.appointment_date || "--"}</td>
              <td>{appointment.appointment_time || "--"}</td>
              <td>{appointment.rendezvous_number || "-"}</td>
              <td>
                <Badge
                  text={appointment.status}
                  color={badgeColor(appointment.status)}
                />
              </td>
              <td>
                <div className="action-buttons">
                  {/* ✅ Correct route for admin edit */}
                  <Link
                    to={`/admin/appointments/edit/${appointment.id}`}
                    className="edit-btn"
                  >
                    <Pencil size={16} />
                  </Link>
                  <button
                    className="delete-btn"
                    onClick={() => onDelete(appointment.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
