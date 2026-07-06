import {
  CalendarClock,
  CalendarDays,
  Save,
  Stethoscope,
  UserRound,
  Phone,
  ClipboardList,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  getAppointmentById,
  updateAppointment,
} from "../../services/appointmentService";

export default function EditAppointment() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Scheduling form state
  const [form, setForm] = useState({
    assigned_doctor: "",
    appointment_date: "",
    appointment_time: "",
    status: "Pending",
  });

  // Patient request info
  const [patient, setPatient] = useState({
    full_name: "",
    phone: "",
    reason: "",
    doctor_type: "",
    date: "",
    time: "",
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadAppointment = async () => {
      try {
        const appointment = await getAppointmentById(id);

        // Patient request details
        setPatient({
          full_name: appointment.full_name || "",
          phone: appointment.phone || "",
          reason: appointment.reason || "",
          doctor_type: appointment.doctor_type || "",
          date: appointment.date || "",
          time: appointment.time || "",
        });

        // Scheduling details
        setForm({
          assigned_doctor: appointment.assigned_doctor ?? "",
          appointment_date: appointment.appointment_date ?? "",
          appointment_time: appointment.appointment_time ?? "",
          status: appointment.status ?? "Pending",
        });
      } catch (err) {
        console.error("Failed to load appointment:", err);
        setError("Failed to load appointment");
      } finally {
        setLoading(false);
      }
    };

    loadAppointment();
  }, [id]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateAppointment(id, {
        assigned_doctor: form.assigned_doctor,
        appointment_date: form.appointment_date,
        appointment_time: form.appointment_time,
        status: form.status,
      });
      alert("Appointment updated successfully");
      navigate("/admin/appointments");
    } catch (err) {
      console.error(err);
      alert("Failed to update appointment");
    }
  };

  if (loading) return <div className="loading">Loading appointment...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="resource-page">
      <section className="resource-hero appointments">
        <div className="resource-copy">
          <span className="eyebrow">Appointment Management</span>
          <h1>Review and Schedule Appointment</h1>
          <p>
            Review patient request details, assign the doctor, choose the appointment date and time,
            and update the appointment status.
          </p>
        </div>
      </section>

      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Patient Information</h2>
        <div className="form-grid">
          <Field icon={UserRound} label="Patient Name">
            <input value={patient.full_name} disabled />
          </Field>
          <Field icon={Phone} label="Phone">
            <input value={patient.phone} disabled />
          </Field>
          <Field icon={ClipboardList} label="Reason">
            <textarea value={patient.reason} disabled />
          </Field>
          <Field icon={Stethoscope} label="Department">
            <input value={patient.doctor_type} disabled />
          </Field>
          <Field icon={CalendarDays} label="Requested Date">
            <input value={patient.date} disabled />
          </Field>
          <Field icon={CalendarClock} label="Requested Time">
            <input value={patient.time} disabled />
          </Field>
        </div>

        <hr />

        <h2>Schedule Appointment</h2>
        <div className="form-grid">
          <Field icon={Stethoscope} label="Doctor">
            <input
              name="assigned_doctor"
              value={form.assigned_doctor}
              onChange={handleChange}
            />
          </Field>

          <Field icon={CalendarDays} label="Appointment Date">
            <input
              type="date"
              name="appointment_date"
              value={form.appointment_date}
              onChange={handleChange}
            />
          </Field>

          <Field icon={CalendarClock} label="Appointment Time">
            <input
              type="time"
              name="appointment_time"
              value={form.appointment_time}
              onChange={handleChange}
            />
          </Field>

          <label className="clinical-field full">
            <span>Status</span>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option>Pending</option>
              <option>Approved</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
          </label>
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="ghost-action"
            onClick={() => navigate("/admin/appointments")}
          >
            Cancel
          </button>
          <button type="submit" className="primary-action">
            <Save size={18} />
            Save Appointment
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ icon: Icon, label, children }) {
  return (
    <label className="clinical-field">
      <span>
        <Icon size={16} />
        {label}
      </span>
      {children}
    </label>
  );
}
