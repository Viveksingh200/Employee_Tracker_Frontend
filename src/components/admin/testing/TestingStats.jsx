"use client";

import { useSelector } from "react-redux";

export default function TestingStats() {
  const { dashboard, bugs, projects, loading } = useSelector((state) => state.testing);

  const inProgress = dashboard?.inProgress ?? (projects || []).filter(
    (p) => (p.status || "").toLowerCase() === "in progress"
  ).length;
  const criticalBugs = (bugs || []).filter(
    (b) => (b.severity || b.priority || "").toLowerCase() === "critical"
  ).length;
  const readyForHandover = dashboard?.testingCompleted ?? (projects || []).filter(
    (p) => ["completed", "testing completed", "ready"].includes((p.status || "").toLowerCase())
  ).length;
  const totalProjects = dashboard?.totalProjects ?? (projects?.length || 1);
  const coverage = dashboard?.testCoverage ?? (
    totalProjects > 0
      ? Math.round((readyForHandover / totalProjects) * 100)
      : 0
  );

  const stats = [
    {
      title: "Modules in Testing",
      value: loading?.dashboard ? "—" : inProgress,
      note: "+2 this week",
      positive: true,
    },
    {
      title: "Critical Bugs Open",
      value: loading?.bugs ? "—" : criticalBugs,
      note: criticalBugs > 0 ? "Requires attention" : "All clear",
      positive: criticalBugs === 0,
    },
    {
      title: "Ready for Handover",
      value: loading?.dashboard ? "—" : readyForHandover,
      note: "On schedule",
      positive: true,
    },
    {
      title: "Test Coverage",
      value: loading?.dashboard ? "—" : `${coverage}%`,
      note: `of ${totalProjects} projects`,
      positive: coverage >= 70,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((item, i) => (
        <div
          key={i}
          className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm"
        >
          <p className="text-sm text-slate-500">{item.title}</p>

          <h2 className="text-3xl font-semibold mt-3">
            {item.value}
          </h2>

          <p
            className={`text-xs mt-3 font-medium ${
              item.positive
                ? "text-emerald-600"
                : "text-red-600"
            }`}
          >
            {item.note}
          </p>
        </div>
      ))}
    </div>
  );
}