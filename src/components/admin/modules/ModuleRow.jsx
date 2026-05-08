"use client";

import { useDispatch } from "react-redux";
import { openModal } from "@/store/slices/modalSlice";
import { removeModule } from "@/store/slices/moduleSlice";

export default function ModuleRow({ module, mobile }) {
  const STATUS_STYLES = {
    IN_PROGRESS: "bg-blue-100 text-blue-700",
    APPROVED: "bg-green-100 text-green-700",
    COMPLETED: "bg-emerald-100 text-emerald-700",
    PENDING: "bg-yellow-100 text-yellow-700",
    REJECTED: "bg-red-100 text-red-700",
  };

  const dispatch = useDispatch();

  const handleDelete = () => {
  dispatch(
    openModal({
      title: "Delete Module",
      message: "Are you sure you want to delete this module?",
      onConfirm: () => dispatch(removeModule(module._id)),
    })
  );
};

  const projectName =
    typeof module.project === "object" ? module.project?.name : module.project;

  const employeeName =
    typeof module.assignedTo === "object"
      ? module.assignedTo?.name
      : module.assignedTo;

  if (mobile) {
    return (
      <div className="p-4 space-y-3">
        <div>
          <p className="font-semibold text-gray-800">{module.name}</p>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500 text-xs">Project</p>
            <p>{projectName}</p>
          </div>

          <div>
            <p className="text-gray-500 text-xs">Employee</p>
            <p>{employeeName}</p>
          </div>

          <div>
            <p className="text-gray-500 text-xs">Status</p>
            <span
              className={`inline-flex px-3 py-1 rounded-full text-xs font-medium
  ${STATUS_STYLES[module.status] || "bg-gray-100 text-gray-700"}`}
            >
              {module.status?.replace("_", " ")}
            </span>
          </div>
        </div>

        <div>
          <p className="text-gray-500 text-xs mb-1">Progress</p>
          <div className="w-full h-2 bg-gray-200 rounded-full">
            <div
              className="h-2 bg-teal-600 rounded-full"
              style={{ width: `${module.progress || 0}%` }}
            />
          </div>
        </div>

        <button
          onClick={handleDelete}
          className="w-full px-4 py-2 bg-red-500 text-white rounded-full text-xs"
        >
          Delete
        </button>
      </div>
    );
  }

  return (
    <tr className="hover:bg-gray-50 transition">
      <td className="px-5 py-4 text-start">{module.name}</td>

      <td className="px-5 py-4 text-start">{projectName}</td>

      <td className="px-5 py-4 text-start">{employeeName}</td>

      <td className="px-5 py-4 text-start">
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap 
    ${STATUS_STYLES[module.status] || "bg-gray-100 text-gray-700"}`}
        >
          {module.status?.replace("_", " ")}
        </span>
      </td>

      <td className="px-5 py-4 text-start">{module.progress || 0}%</td>

      <td className="px-5 py-4 text-start">
        {module.deadline ? new Date(module.deadline).toLocaleDateString() : "-"}
      </td>

      <td className="px-5 py-4 text-start">
        <button
          onClick={handleDelete}
          className="px-4 py-1 bg-red-500 text-white rounded-full text-xs"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}
