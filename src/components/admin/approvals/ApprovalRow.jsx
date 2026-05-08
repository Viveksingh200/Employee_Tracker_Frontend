"use client";

import { useDispatch } from "react-redux";
import {
  changeProjectStatus,
  deleteProject,
} from "@/store/slices/projectSlice";

export default function ApprovalRow({ item }) {
  const dispatch = useDispatch();

  const handleApprove = async (id) => {
    await dispatch(changeProjectStatus({ id, status: "APPROVED" }));
  };

  const handleReject = async (id) => {
    await dispatch(changeProjectStatus({ id, status: "IN_PROGRESS" }));
  };

  const handleDelete = (id) => {
    if (confirm("Delete this project?")) {
      dispatch(deleteProject(id));
    }
  };

  return (
    <tr className="hover:bg-slate-50 transition border-gray-300">
      
      {/* Project */}
      <td className="px-6 py-4">
        <p className="font-medium text-slate-800">
          {item.name}
        </p>
        <p className="text-slate-500 text-xs">
          {item.description || "No description"}
        </p>
      </td>

      {/* Status */}
      <td className="px-6 py-4 text-center">
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            item.status === "APPROVED"
              ? "bg-green-100 text-green-700"
              : item.status === "IN_PROGRESS"
              ? "bg-yellow-100 text-yellow-700"
              : item.status === "TESTING_COMPLETED"
              ? "bg-blue-100 text-blue-700"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {item.status}
        </span>
      </td>

      {/* Date */}
      <td className="px-6 py-4 text-center text-slate-500">
        {new Date(item.createdAt).toLocaleDateString()}
      </td>

      {/* Assigned */}
      <td className="px-6 py-4 text-center text-slate-700">
        {item.assignedTo?.name || "N/A"}
      </td>

      {/* Actions */}
      <td className="px-6 py-4 text-center">
        <div className="flex gap-2">

          {item.status === "APPROVED" ? (
            <span className="px-3 py-1 text-xs rounded-lg bg-green-100 text-green-700">
              Approved
            </span>
          ) : (
            <>
              <button
                onClick={() => handleApprove(item._id)}
                disabled={item.status !== "TESTING_COMPLETED"}
                className={`px-3 py-1 text-xs rounded-lg transition
                  ${
                    item.status === "TESTING_COMPLETED"
                      ? "bg-green-100 text-green-700 hover:bg-green-200"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
              >
                Approve
              </button>

              <button
                onClick={() => handleReject(item._id)}
                disabled={item.status !== "TESTING_COMPLETED"}
                className={`px-3 py-1 text-xs rounded-lg transition
                  ${
                    item.status === "TESTING_COMPLETED"
                      ? "bg-yellow-100 text-yellow-700 hover:bg-yellow-200"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
              >
                Reject
              </button>
            </>
          )}

          <button
            onClick={() => handleDelete(item._id)}
            className="px-3 py-1 text-xs rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition"
          >
            Delete
          </button>

        </div>
      </td>
    </tr>
  );
}