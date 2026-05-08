"use client";

import { EllipsisVertical, CloudDownload } from "lucide-react";

export default function KTTableRow({
  name,
  category,
  project,
  uploadedBy,
  date,
  size,
}) {
  return (
    <tr className="border-b border-gray-200 hover:bg-gray-50">
      <td className="px-6 py-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center text-gray-500">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6M9 16h6M9 8h6m2 0h.01M6 2h13a2 2 0 012 2v16a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2z" /></svg>
        </div>
        <div className="flex flex-col">
          <p className="text-sm font-medium text-gray-900">{name}</p>
          <p className="text-xs text-gray-500">{size}</p>
        </div>
      </td>
      <td className="px-6 py-4">
        <p className="text-sm text-gray-700">{category}</p>
      </td>
      <td className="px-6 py-4">
        <span className="px-3 py-1 text-xs bg-gray-100 rounded-full text-gray-700">{project}</span>
      </td>
      <td className="px-6 py-4 flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500">
          {uploadedBy?.charAt(0) || "U"}
        </div>
        <p className="text-sm text-gray-700">{uploadedBy}</p>
      </td>
      <td className="px-6 py-4">
        <p className="text-sm text-gray-700">{date}</p>
      </td>
      <td className="px-6 py-4">
        <p className="text-sm text-gray-700">{size}</p>
      </td>
      <td className="px-6 py-4 flex items-center gap-3 justify-end">
        <button className="p-2 hover:bg-gray-100 rounded-lg" title="Download">
          <CloudDownload size={18} />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-lg" title="More">
          <EllipsisVertical size={18} />
        </button>
      </td>
    </tr>
  );
}