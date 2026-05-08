export default function ModuleRow({ module }) {
  const status = module?.status || "IN_PROGRESS";
  const priority = module?.priority || "MEDIUM";
  const projectName =
    (typeof module?.project === "object" ? module?.project?.name : null) ||
    module?.projectName ||
    "—";
  const teamLeadName =
    (typeof module?.assignedTo === "object" ? module?.assignedTo?.name : null) ||
    module?.teamLead?.name ||
    "—";

  const statusStyle =
    status === "COMPLETED" || status === "APPROVED"
      ? "bg-green-100 text-green-700"
      : status === "AT_RISK" || status === "BLOCKED"
      ? "bg-red-100 text-red-700"
      : "bg-blue-100 text-blue-600";

  const priorityStyle =
    priority === "HIGH" || priority === "CRITICAL"
      ? "bg-red-100 text-red-600"
      : priority === "LOW"
      ? "bg-gray-100 text-gray-600"
      : "bg-amber-100 text-amber-700";

  const deadline = module?.deadline
    ? new Date(module.deadline).toLocaleDateString()
    : "—";

  return (
    <tr className="border-t hover:bg-gray-50 transition">

      <td className="px-6 py-4">
        <p className="font-medium text-gray-900">
          {module?.name || "Untitled Module"}
        </p>
        <p className="text-xs text-gray-500">
          {module?.description || projectName}
        </p>
      </td>

      <td className="px-6 py-4 text-gray-600">
        {projectName}
      </td>

      <td className="px-6 py-4">
        <span className={`${statusStyle} px-3 py-1 rounded-full text-xs`}>
          {String(status).replaceAll("_", " ")}
        </span>
      </td>

      <td className="px-6 py-4">
        <span className={`${priorityStyle} px-3 py-1 rounded-full text-xs`}>
          {String(priority).replaceAll("_", " ")}
        </span>
      </td>

      <td className="px-6 py-4 text-gray-600">
        {deadline}
      </td>

      <td className="px-6 py-4 text-gray-600">
        {teamLeadName}
      </td>

      <td className="px-6 py-4">
        <button className="bg-gray-100 px-4 py-2 rounded-lg text-sm shadow-sm hover:bg-gray-200 transition">
          Manage
        </button>
      </td>

    </tr>
  );
}