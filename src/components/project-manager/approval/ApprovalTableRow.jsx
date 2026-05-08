"use client";

import { X, Check } from "lucide-react";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { approveApproval, rejectApproval } from "@/store/slices/approvalSlice";

export default function ApprovalTableRow({
  moduleName,
  moduleId,
  project,
  manager,
  managerImage,
  completionDate,
  deadline,
  status,
  onApprove,
  onReject,
  itemId,
}) {
  const dispatch = useDispatch();

  const resolvedId = itemId || moduleId;

  const handleApprove = () => {
    if (onApprove) return onApprove();
    if (!resolvedId) return;
    dispatch(approveApproval(resolvedId));
  };

  const handleReject = () => {
    if (onReject) return onReject();
    if (!resolvedId) return;
    dispatch(rejectApproval(resolvedId));
  };

  const statusConfig = {
    pending: { bg: "bg-amber-50", text: "text-amber-700", badge: "bg-amber-100" },
    overdue: { bg: "bg-red-50", text: "text-red-700", badge: "bg-red-100" },
    review: { bg: "bg-blue-50", text: "text-blue-700", badge: "bg-blue-100" },
  };

  const config = statusConfig[status] || statusConfig.pending;

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors group">
      {/* Module Name */}
      <td className="px-8 py-5">
        <div className="flex flex-col">
          <p className="text-sm font-semibold text-gray-800 group-hover:text-cyan-600 transition-colors">{moduleName}</p>
          <p className="text-[10px] text-gray-400 font-mono mt-0.5">{moduleId}</p>
        </div>
      </td>

      {/* Project */}
      <td className="px-8 py-5">
        <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-gray-100 text-gray-600 border border-gray-200">
          {project}
        </span>
      </td>

      {/* Developer */}
      <td className="px-8 py-5">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 text-[10px] font-bold border border-indigo-100">
            {manager?.charAt(0).toUpperCase()}
          </div>
          <p className="text-sm font-medium text-gray-700">{manager}</p>
        </div>
      </td>

      {/* Completion Date */}
      <td className="px-8 py-5">
        <p className="text-sm font-medium text-gray-500">{completionDate}</p>
      </td>

      {/* Deadline */}
      <td className="px-8 py-5">
        <p className="text-sm font-medium text-gray-500">{deadline}</p>
      </td>

      {/* Status */}
      <td className="px-8 py-5">
        <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${config.badge} ${config.text} border border-current opacity-80`}>
          {status}
        </span>
      </td>

      {/* Actions */}
      <td className="px-8 py-5 text-right">
        <div className="flex items-center justify-end gap-3">
          <button
            onClick={handleReject}
            className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:bg-red-50 hover:border-red-100 hover:text-red-600 text-gray-500 px-4 py-2 rounded-xl font-bold text-xs transition-all shadow-sm active:scale-95"
          >
            <X size={14} />
            REJECT
          </button>
          <button
            onClick={handleApprove}
            className="inline-flex items-center gap-2 bg-gray-900 hover:bg-teal-600 text-white px-4 py-2 rounded-xl font-bold text-xs transition-all shadow-sm hover:shadow-md active:scale-95"
          >
            <Check size={14} />
            APPROVE
          </button>
        </div>
      </td>
    </tr>
  );
}

