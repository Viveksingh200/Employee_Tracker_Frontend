"use client";

import { Download, Plus } from "lucide-react";
import {
  Pill,
  Card,
  SectionHeader,
  StatusBadge,
  PriorityBadge,
} from "./ProjectWidgets";
import { useDispatch } from "react-redux";
import {
  changeProjectStatus,
  deleteProject,
} from "@/store/slices/projectSlice";
import { useRouter } from "next/navigation";

export default function ProjectsTable({ rows, onNewProject }) {

  const dispatch = useDispatch();
  const router = useRouter();

  /* ===============================
     STATUS SORT ORDER (Enterprise)
  =============================== */

  const statusOrder = {
    COMPLETED: 1,
    TESTING_COMPLETED: 2,
    UNDER_TESTING: 3,
    IN_PROGRESS: 4,
    PENDING: 5,
    APPROVED: 6,
  };

  const sortedRows = [...rows].sort(
    (a, b) => statusOrder[a.status] - statusOrder[b.status]
  );

  /* ===============================
     EXPORT CSV
  =============================== */

  const exportCSV = () => {
    const headers = ["Project", "Manager", "Status", "Deadline", "Priority"];

    const csvRows = sortedRows.map((p) => [
      p.name,
      p.assignedTo?.name || "",
      p.status,
      p.deadline,
      p.priority,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...csvRows].map((e) => e.join(",")).join("\n");

    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", "projects.csv");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <Card className="p-6">
      <SectionHeader
        title="Projects Timeline & Health"
        subtitle="Sorted by target release date"
        right={
  <div className="flex items-center gap-3">

    <button
      onClick={onNewProject}
      className="inline-flex items-center gap-2 rounded-2xl bg-teal-600 text-white px-4 py-2 text-sm font-semibold hover:bg-teal-700 transition"
    >
      <Plus size={18} />
      New Project
    </button>

    <button
      onClick={exportCSV}
      className="inline-flex items-center gap-2 rounded-2xl border border-teal-200 bg-white px-4 py-2 text-sm font-semibold text-teal-700 hover:bg-teal-50 transition"
    >
      <Download size={18} />
      Export
    </button>

  </div>
}
      />

      <div className="mt-5 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-500 border-b">
              <th className="py-3 pr-4 font-medium">Project</th>
              <th className="py-3 pr-4 font-medium">Manager</th>
              <th className="py-3 pr-4 font-medium">Status</th>
              <th className="py-3 pr-4 font-medium">Deadline</th>
              <th className="py-3 pr-4 font-medium">Priority</th>
            </tr>
          </thead>

          <tbody>
            {sortedRows.map((p) => (
              <tr key={p._id} className="border-b last:border-b-0">
                {/* Project */}
                <td className="py-4 pr-4">
                  <p className="font-semibold text-gray-900">{p.name}</p>
                </td>

                {/* Manager */}
                <td className="py-4 pr-4 text-gray-700">
                  {p.assignedTo?.name || "—"}
                </td>

                {/* Status */}
                <td className="py-4 pr-4">
                  <StatusBadge status={p.status} />
                </td>

                {/* Deadline */}
                <td className="py-4 pr-4">
                  <Pill tone="teal">
                    {p.deadline
                      ? new Date(p.deadline).toLocaleDateString()
                      : "Not set"}
                  </Pill>
                </td>

                {/* Priority */}
                <td className="py-4 pr-4">
                  <PriorityBadge priority={p.priority} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {!sortedRows.length && (
          <div className="py-10 text-center text-gray-500">
            No projects found.
          </div>
        )}
      </div>
    </Card>
  );
}