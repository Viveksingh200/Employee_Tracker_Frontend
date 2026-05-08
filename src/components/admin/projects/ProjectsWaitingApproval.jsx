"use client";

import { useSelector } from "react-redux";
import { selectProjectsWaitingApproval } from "@/store/slices/projectSlice";
import { Card, SectionHeader, Pill } from "./ProjectWidgets";

export default function ProjectsWaitingApproval() {

  const projects = useSelector(selectProjectsWaitingApproval);

  return (
    <Card className="p-6">

      <SectionHeader
        title="Projects Waiting for Approval"
        subtitle="Admin action required"
        right={<Pill tone="amber">{projects.length} Pending</Pill>}
      />

      <div className="mt-5 space-y-4">

        {projects.length === 0 && (
          <p className="text-sm text-gray-500">
            No projects waiting for approval
          </p>
        )}

        {projects.map((p) => (
          <div
            key={p._id}
            className="flex items-center justify-between border rounded-xl px-4 py-3 hover:bg-gray-50"
          >

            <div>
              <p className="text-sm font-semibold text-gray-900">
                {p.name}
              </p>

              <p className="text-xs text-gray-500">
                Manager: {p.assignedTo?.name || "Unknown"}
              </p>
            </div>

            <Pill tone="amber">Needs Approval</Pill>

          </div>
        ))}

      </div>

    </Card>
  );
}