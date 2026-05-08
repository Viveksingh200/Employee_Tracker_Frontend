"use client";

export default function ModuleRow({ module, onView }) {

  return (
    <tr className="border-b hover:bg-gray-50 transition">

      {/* Module */}
      <td className="py-4 px-4">
        <div className="font-medium text-gray-800">
          {module.title}
        </div>
        <div className="text-sm text-gray-400">
          {module.code}
        </div>
      </td>

      {/* Project */}
      <td className="py-4 px-4 text-gray-600">
        {module.project}
      </td>

      {/* Manager */}
      <td className="py-4 px-4 text-gray-600">
        {module.manager}
      </td>

      {/* Deadline */}
      <td className="py-4 px-4 text-gray-600">
        {module.deadline}
      </td>

      {/* STATUS */}
      <td className="py-4 px-4">
        <span
          className={`inline-flex items-center px-3 py-1 text-sm rounded-full font-medium whitespace-nowrap ${
            module.status === "Completed"
              ? "bg-green-100 text-green-600"
              : module.status === "Blocked"
              ? "bg-red-100 text-red-600"
              : "bg-blue-100 text-blue-600"
          }`}
        >
          {module.status}
        </span>
      </td>

      {/* PROGRESS - Gradient */}
      <td className="py-4 px-4 w-48">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${
              module.progress >= 70
                ? "bg-gradient-to-r from-green-400 to-teal-500"
                : "bg-gradient-to-r from-yellow-400 to-red-500"
            }`}
            style={{ width: `${module.progress}%` }}
          ></div>
        </div>
        <span className="text-sm text-gray-500 ml-2">
          {module.progress}%
        </span>
      </td>

      {/* ACTION */}
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">

          <button
            onClick={() => onView(module)}
            className="px-4 py-1.5 bg-teal-500 text-white rounded-lg text-sm hover:bg-teal-600 transition"
          >
            View
          </button>

          <span
            className={`text-sm font-medium ${
              module.actionState === "Completed"
                ? "text-green-600"
                : "text-orange-500"
            }`}
          >
            {module.actionState}
          </span>

        </div>
      </td>

    </tr>
  );
}