export default function WorklogRow({ log }) {
  if (!log) return null;

  // Let's log the exact object from the backend inside the browser console
  // console.log("Incoming Worklog Row Data:", log);

  // Attempt to safely extract the employee's name across various common API structures
  const employeeName =
    log.developer?.name ||
    log.developerId?.name ||
    log.DEVELOPER?.name ||
    log.employee?.name ||
    log.user?.name ||
    log.employeeId?.name ||
    log.userName ||
    log.name ||
    "Unknown Employee";

  const initial = employeeName !== "Unknown Employee" ? employeeName.charAt(0).toUpperCase() : "U";

  return (
    <tr className="hover:bg-cyan-50/30 transition-colors group cursor-default">

      <td className="px-8 py-5 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-700 font-bold border border-indigo-100 shadow-sm">
          {initial}
        </div>
        <span className="font-semibold text-gray-800">
          {employeeName}
        </span>
      </td>

      <td className="px-6 py-4">
        <span className="bg-indigo-50 text-indigo-600 border border-indigo-100 font-medium text-xs px-3 py-1.5 rounded-lg whitespace-nowrap">
          {log.projectId?.name || log.projectName || "N/A"}
        </span>
      </td>

      <td className="px-6 py-4">
        <span className="text-sm font-medium text-gray-700 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-lg">
          {log.moduleId?.name || log.moduleName || "N/A"}
        </span>
      </td>

      <td className="px-6 py-4 text-sm font-medium text-gray-500">
        {new Date(log.date || log.createdAt).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })}
      </td>

      <td className="px-6 py-4">
        <div className="text-sm text-gray-600 max-w-[200px] truncate" title={log.description}>
          {log.description || "N/A"}
        </div>
      </td>

    </tr>
  );
}