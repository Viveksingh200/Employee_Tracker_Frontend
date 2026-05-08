"use client";

import ModulesTopbar from "./ModulesTopbar";
import ModuleStats from "./ModuleStats";
import ModuleTable from "./ModuleTable";

export default function EmployeeModulesPage() {
  return (
    <div className="p-4 md:p-6 space-y-6 bg-gray-100 min-h-screen">
      
      {/* Top Section */}
      <ModulesTopbar />

      {/* Stats Cards */}
      <ModuleStats />

      {/* Modules Table */}
      <ModuleTable />

    </div>
  );
}