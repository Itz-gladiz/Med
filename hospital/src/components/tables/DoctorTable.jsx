// =======================
// Imports
// =======================
import Table from "./Table";
import Badge from "../common/Badge";

function DoctorRow({ doctor, index }) {
  const doctorId = doctor.id || doctor._id;

  return (
    <tr key={doctorId || index} className="border-b border-slate-100 hover:bg-slate-50">
      <td className="px-4 py-3 text-slate-600">{doctorId}</td>
      <td className="px-4 py-3 font-semibold text-slate-800">
        {doctor.name || doctor.full_name || "Unknown"}
      </td>
      <td className="px-4 py-3 text-slate-600">{doctor.email || "-"}</td>
      <td className="px-4 py-3 text-slate-600">{doctor.phone || "-"}</td>
      <td className="px-4 py-3 text-slate-600">{doctor.specialization || "-"}</td>
      <td className="px-4 py-3 text-slate-600">{doctor.department || "-"}</td>
      <td className="px-4 py-3 text-slate-600">
        {doctor.experience ? `${doctor.experience} years` : "-"}
      </td>
      <td className="px-4 py-3 text-slate-600">{doctor.start_time || "-"}</td>
      <td className="px-4 py-3 text-slate-600">{doctor.end_time || "-"}</td>
      <td className="px-4 py-3">
        <Badge
          text={doctor.status || "Unknown"}
          color={doctor.status === "Available" ? "green" : "red"}
        />
      </td>
    </tr>
  );
}

const DoctorTable = ({ doctors }) => {
  const columns = [
    "ID",
    "Full Name",
    "Email",
    "Phone",
    "Specialization",
    "Department",
    "Experience",
    "Start Time",
    "End Time",
    "Status"
  ];

  return (
    <Table
      columns={columns}
      data={doctors}
      renderRow={(doctor, index) => <DoctorRow doctor={doctor} index={index} />}
    />
  );
};

export default DoctorTable;
