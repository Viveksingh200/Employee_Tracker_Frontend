import WorklogRow from "./WorklogRow";

export default function WorklogTable({
  worklogs,
  onApprove,
  onReject,
  onView,
  onDelete,
}) {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden">
      <table className="w-full text-sm text-left">
        <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
          <tr>
            <th className="px-6 py-4">Employee</th>
            <th className="px-6 py-4">Project</th>
            <th className="px-6 py-4">Module</th>
            <th className="px-6 py-4">Date</th>
            <th className="px-6 py-4">Summary</th>
            {/* <th className="px-6 py-4">Status</th> */}
            <th className="px-6 py-4">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y">
  {worklogs?.map((log) => (
    <WorklogRow
      key={log._id}
      log={log}
      onApprove={onApprove}
      onReject={onReject}
      onView={onView}
      onDelete={onDelete}
    />
  ))}
</tbody>
      </table>
    </div>
  );
}