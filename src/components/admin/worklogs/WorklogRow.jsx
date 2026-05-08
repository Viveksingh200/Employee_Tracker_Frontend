"use client";

import { CheckCircle, XCircle, Eye, Trash2 } from "lucide-react";

export default function WorklogRow({ log, onView, onDelete }) {

  // const getStatusStyle = (status) => {
  //   switch (status) {
  //     case "Approved":
  //       return "bg-green-100 text-green-600";
  //     case "Rejected":
  //       return "bg-red-100 text-red-600";
  //     default:
  //       return "bg-yellow-100 text-yellow-600";
  //   }
  // };

  return (
    <tr className="hover:bg-gray-50 border-b border-gray-300">

      <td className="px-6 py-4 font-medium text-gray-800">
        {log.employee?.name || "-"}
      </td>

      <td className="px-6 py-4">
        {log.project?.name || "-"}
      </td>

      <td className="px-6 py-4">
        {log.module?.name || "-"}
      </td>

      <td className="px-6 py-4">
        {log.createdAt
          ? new Date(log.createdAt).toLocaleDateString()
          : "-"}
      </td>

      <td className="px-6 py-4 max-w-xs truncate">
        {log.description}
      </td>

      {/* <td className="px-6 py-4">
        <span
          className={`px-3 py-1 text-xs rounded-full font-medium ${getStatusStyle(
            log.status
          )}`}
        >
          {log.status || "Pending"}
        </span>
      </td> */}

      <td className="px-6 py-4 flex gap-3">
        {/* View */}
        <button
          onClick={() => onView(log)}
          className="text-gray-500 hover:text-gray-800 transition"
          title="View Worklog"
        >
          <Eye size={18} />
        </button>

        {/* Delete */}
        <button
          onClick={() => onDelete(log._id)}
          className="text-red-400 hover:text-red-600 transition"
          title="Delete Worklog"
        >
          <Trash2 size={18} />
        </button>
      </td>

    </tr>
  );
}