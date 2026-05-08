"use client";

import React from "react";
import ModuleRow from "./ModuleRow";
import { useSelector } from "react-redux";

export default function ModuleTable() {
  const modules = useSelector((state) => state.modules.items);

  const groupedModules = modules.reduce((acc, module) => {
    const projectName =
      typeof module.project === "object"
        ? module.project?.name
        : module.project || "Unassigned";

    if (!acc[projectName]) {
      acc[projectName] = [];
    }

    acc[projectName].push(module);

    return acc;
  }, {});

  return (
    <div className="mt-4 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="px-4 sm:px-6 py-5 border-b border-gray-200 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">
            Modules overview
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Read-only list of modules owned by managers and team leads.
          </p>
        </div>

        <button className="px-5 py-2 bg-teal-100 text-teal-700 rounded-full text-sm font-medium whitespace-nowrap self-start sm:self-auto">
          Admin view • Logged actions
        </button>
      </div>

      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr className="border-b border-gray-200">
              {[
                "Module",
                "Project",
                "Employee",
                "Status",
                "Progress",
                "Deadline",
                "Actions",
              ].map((head) => (
                <th key={head} className="px-5 py-4 text-start font-medium">
                  {head}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200">
            {Object.entries(groupedModules).map(([project, modules]) => (
  <React.Fragment key={project}>
    {/* Project Header Row */}
    <tr className="bg-gray-100">
      <td colSpan={7} className="px-5 py-3 font-semibold text-gray-700">
        {project}
      </td>
    </tr>

    {/* Modules */}
    {modules.map((module) => (
      <ModuleRow key={module._id} module={module} />
    ))}
  </React.Fragment>
))}
          </tbody>
        </table>
      </div>

      {/* Mobile */}
      <div className="lg:hidden divide-y divide-gray-200">
        {Object.entries(groupedModules).map(([project, modules]) => (
          <div key={project}>
            {/* Project Header */}
            <div className="px-4 py-2 bg-gray-100 font-semibold text-gray-700">
              {project}
            </div>

            {/* Modules */}
            {modules.map((module) => (
              <ModuleRow key={module._id} module={module} mobile />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
