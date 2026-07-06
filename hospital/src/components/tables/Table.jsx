const Table = ({ columns, data, renderRow }) => {
  const rows = Array.isArray(data) ? data : [];

  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
      <table className="w-full text-left">

        {/* HEADER */}
        <thead className="bg-slate-50 text-sm text-slate-600">
          <tr>
            {columns.map((col, index) => (
              <th
                key={index}
                className="whitespace-nowrap px-4 py-3 font-bold"
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>

        {/* BODY */}
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="py-8 text-center text-slate-500"
              >
                No data available
              </td>
            </tr>
          ) : (
            rows.map((item, index) => renderRow(item, index))
          )}
        </tbody>

      </table>
    </div>
  );
};

export default Table;
