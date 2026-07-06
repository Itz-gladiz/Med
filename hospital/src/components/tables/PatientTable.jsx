import Table from "./Table";

const PatientTable = ({ patients, onEdit, onDelete }) => {
  const columns = [
    "ID",
    "User ID",
    "Name",
    "Doctor",
    "Gender",
    "Date of Birth",
    "Phone",
    "Address",
    "Actions",
  ];

  return (
    <Table
      columns={columns}
      data={patients}
      renderRow={(patient, index) => {
        const doctorName =
          patient.doctor ||
          patient.assigned_doctor ||
          patient.doctor_name ||
          patient.assigned_doctor_name ||
          patient.doctor?.full_name ||
          patient.doctor?.name ||
          patient.assigned_doctor?.full_name ||
          patient.assigned_doctor?.name ||
          "Unassigned";

        return (
          <tr key={patient.id || index} className="border-b border-slate-100 hover:bg-slate-50">
            <td className="px-4 py-3">{patient.id}</td>
            <td className="px-4 py-3">{patient.user_id}</td>
            <td className="px-4 py-3 font-semibold text-slate-800">{patient.full_name}</td>
            <td className="px-4 py-3">{doctorName}</td>
            <td className="px-4 py-3">{patient.gender}</td>
            <td className="px-4 py-3">{patient.date_of_birth}</td>
            <td className="px-4 py-3">{patient.phone}</td>
            <td className="px-4 py-3">{patient.address}</td>
            <td className="flex gap-2 px-4 py-3">
              <button className="rounded-lg border px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-50">
                View
              </button>
              <button
                onClick={() => onEdit(patient)}
                className="rounded-lg border px-3 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-50"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(patient.id)}
                className="rounded-lg border px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-50"
              >
                Delete
              </button>
            </td>
          </tr>
        );
      }}
    />
  );
};

export default PatientTable;
