"use client";

import ApprovalRow from "./ApprovalRow";
import { useSelector } from "react-redux";

export default function ApprovalsTable() {
  const projects = useSelector((s) => s.projects.items);
  const loading = useSelector((s) => s.projects.loading);

  /* =========================
     SORT: TESTING_COMPLETED FIRST
  ========================= */
  const sortedProjects = [...projects].sort((a, b) => {
    if (a.status === "TESTING_COMPLETED" && b.status !== "TESTING_COMPLETED") {
      return -1;
    }
    if (a.status !== "TESTING_COMPLETED" && b.status === "TESTING_COMPLETED") {
      return 1;
    }
    return 0;
  });

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm">
        Loading projects...
      </div>
    );
  }

  if (!sortedProjects.length) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm text-center">
        No projects found
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
      <table className="w-full text-sm text-left">
        
        {/* Table Head */}
        <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
          <tr>
            <th className="px-6 py-4">Project</th>
            <th className="px-6 py-4 text-center">Status</th>
            <th className="px-6 py-4 text-center">Created At</th>
            <th className="px-6 py-4 text-center">Assigned To</th>
            <th className="px-6 py-4 text-center">Actions</th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody className="divide-y">
          {sortedProjects.map((item) => (
            <ApprovalRow key={item._id} item={item} />
          ))}
        </tbody>
      </table>
    </div>
  );
}