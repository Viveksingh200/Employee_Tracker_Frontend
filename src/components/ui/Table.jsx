export default function Table({ columns = [], rows = [], emptyText = "No data" }) {
  return (
    <div className="overflow-x-auto border rounded-2xl">
      <table className="w-full text-sm border-collapse">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            {columns.map((c) => (
              <th key={c.key} className="px-4 py-3 border text-left whitespace-nowrap">
                {c.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => (
            <tr key={r.id || idx} className="hover:bg-gray-50">
              {columns.map((c) => (
                <td key={c.key} className="px-4 py-3 border whitespace-nowrap">
                  {typeof c.render === "function" ? c.render(r, idx) : r[c.key]}
                </td>
              ))}
            </tr>
          ))}
          {!rows.length ? (
            <tr>
              <td className="px-4 py-8 text-gray-500" colSpan={columns.length}>
                {emptyText}
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}