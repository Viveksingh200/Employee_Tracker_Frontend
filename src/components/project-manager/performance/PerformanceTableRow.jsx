"use client";

import { EllipsisVertical } from "lucide-react";

export default function PerformanceTableRow({
  employee,
  uid,
  role,
  project,
  rating,
  status,
}) {
  // determine bar color based on rating
  let barColor = "bg-green-500";
  let ratingLabel = "Excellent";
  if (rating < 6) {
    barColor = "bg-red-500";
    ratingLabel = "Low";
  } else if (rating < 8) {
    barColor = "bg-amber-500";
    ratingLabel = "Average";
  } else {
    barColor = "bg-green-500";
    ratingLabel = "Excellent";
  }

  const statusConfig = {
    "Top Rated": "bg-green-100 text-green-700",
    "Consistent": "bg-blue-100 text-blue-700",
    "Improving": "bg-amber-100 text-amber-700",
    "Attention needed": "bg-red-100 text-red-700",
    "No Tasks": "bg-gray-100 text-gray-500",
  };

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50/50 transition-colors group cursor-default">
      <td className="px-8 py-5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-center text-indigo-700 font-bold">
            {employee?.charAt(0) || "E"}
          </div>
          <div className="flex flex-col">
            <p className="text-sm font-semibold text-gray-800">{employee}</p>
            <p className="text-[10px] text-gray-400 font-mono mt-0.5 uppercase tracking-tighter">ID: {uid}</p>
          </div>
        </div>
      </td>
      <td className="px-8 py-5">
        <span className="text-xs font-medium text-gray-600 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-lg">
          {role}
        </span>
      </td>
      <td className="px-8 py-5">
        <p className="text-sm font-semibold text-gray-700 underline underline-offset-4 decoration-gray-100 group-hover:decoration-cyan-200 transition-all">{project}</p>
      </td>
      <td className="px-8 py-5">
        <div className="flex flex-col gap-1.5 max-w-[120px] mx-auto">
          <div className="flex justify-between items-end">
             <span className="text-lg font-bold text-gray-900 leading-none">{rating}</span>
             <span className={`text-[10px] font-bold uppercase tracking-wider ${rating < 7 ? 'text-red-500' : 'text-emerald-600'}`}>{ratingLabel}</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className={`${barColor} h-full rounded-full transition-all duration-1000`} style={{ width: `${(rating / 10) * 100}%` }} />
          </div>
        </div>
      </td>
      <td className="px-8 py-5">
        <span className={`inline-flex items-center px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-lg border ${statusConfig[status] || "bg-gray-50 text-gray-500 border-gray-100 opacity-80"}`}>
          {status}
        </span>
      </td>
      <td className="px-8 py-5 text-right">
        <button className="p-2.5 hover:bg-gray-100 rounded-xl text-gray-400 hover:text-gray-900 transition-all">
          <EllipsisVertical size={20} />
        </button>
      </td>
    </tr>
  );
}