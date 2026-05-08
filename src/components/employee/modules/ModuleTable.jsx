"use client";

import { useState } from "react";
import ModuleRow from "./ModuleRow";
import ModuleDetailsModal from "./ModuleDetailsModal";

export default function ModuleTable() {

  const [selectedModule, setSelectedModule] = useState(null);

  const [modules, setModules] = useState([
    {
      id: 1,
      title: "User Authentication API",
      code: "#MOD-1024",
      project: "FinTech Core Upgrade",
      manager: "Prashant Sir",
      deadline: "Oct 24, 2025",
      status: "In Progress",
      actionState: "Pending",
      progress: 75,
    },
    {
      id: 2,
      title: "Dashboard UI Components",
      code: "#MOD-1042",
      project: "Internal Analytics",
      manager: "Prashant Sir",
      deadline: "Sep 25, 2025",
      status: "Completed",
      actionState: "Completed",
      progress: 100,
    },
  ]);

  const handleSubmit = (moduleId) => {
    setModules((prev) =>
      prev.map((m) =>
        m.id === moduleId
          ? {
              ...m,
              status: "Completed",
              actionState: "Completed",
              progress: 100,
            }
          : m
      )
    );
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-600 text-sm uppercase">
            <tr>
              <th className="py-3 px-4">Module</th>
              <th className="py-3 px-4">Project</th>
              <th className="py-3 px-4">Manager</th>
              <th className="py-3 px-4">Deadline</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Progress</th>
              <th className="py-3 px-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {modules.map((module) => (
              <ModuleRow
                key={module.id}
                module={module}
                onView={setSelectedModule}
              />
            ))}
          </tbody>
        </table>
      </div>

      <ModuleDetailsModal
        module={selectedModule}
        onClose={() => setSelectedModule(null)}
        onSubmit={handleSubmit}
      />
    </>
  );
}