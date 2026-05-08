// main conatiner
// connects Redux
// composes all components together

// EmployeeDashboardPage → Responsible for page layout only.


"use client";

import Topbar from "./Topbar";
import OverviewPanel from "./OverviewPanel";
import WorklogIntensity from "./WorklogIntensity";
import TaskStatus from "./TaskStatus";
import AssignedModules from "./AssignedModules";
import PendingActions from "./PendingActions";
import ModuleCompletion from "./ModuleCompletion";

export default function EmployeeDashboardPage() {
  return (
    <div className="  space-y-6 bg-gray-100 min-h-screen ">
      
      {/* Top Navigation */}
      <Topbar />

      {/* Overview Stats Cards */}
      <OverviewPanel />

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <WorklogIntensity />
        </div>

        <TaskStatus />
      </div>

      {/* Assigned Modules + Pending Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AssignedModules />
        <PendingActions />
      </div>

      {/* Project-wise Module Completion */}
      <ModuleCompletion />
    </div>
  );
}