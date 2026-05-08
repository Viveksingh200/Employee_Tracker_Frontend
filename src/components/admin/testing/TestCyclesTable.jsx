"use client";

import { useMemo } from "react";
import { useSelector } from "react-redux";
import TestCycleRow from "./TestCycleRow";

const mapStatusToCycle = (status) => {
  const s = (status || "").toLowerCase();
  if (["completed", "testing completed", "ready"].includes(s)) return "READY";
  if (["in progress", "testing"].includes(s)) return "TESTING";
  return "BLOCKED";
};

const formatDate = (date) => {
  if (!date) return "—";
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

export default function TestCyclesTable() {
  const { projects, bugs, loading, error } = useSelector((state) => state.testing);

  const rows = useMemo(() => {
    if (!projects?.length) return [];
    return projects.map((p) => {
      const projectBugs = (bugs || []).filter(
        (b) => b.projectId === p._id || b.project === p._id
      );
      return {
        module: p.name || p.projectName || "Untitled",
        sub: p.subModule || p.description || "—",
        project: p.name || p.projectName || p.project || "—",
        owner: p.managerName || p.manager || p.projectManager || "Not Assigned",
        coverage: p.testCoverage ?? p.coverage ?? 0,
        status: mapStatusToCycle(p.status),
        defects: projectBugs.length,
        due: formatDate(p.deadline || p.dueDate),
      };
    });
  }, [projects, bugs]);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">

      <div className="px-6 py-5 border-b border-slate-200">
        <h2 className="text-lg font-semibold">
          Active Test Cycles
        </h2>
      </div>

      {/* Header */}
      <div className="grid grid-cols-8 px-6 py-4 text-xs font-semibold text-slate-500 bg-slate-50">
        <span className="col-span-2">MODULE NAME</span>
        <span>PROJECT</span>
        <span>QA OWNER</span>
        <span>TEST COVERAGE</span>
        <span>STATUS</span>
        <span>OPEN DEFECTS</span>
        <span>HANDOVER DUE</span>
      </div>

      {loading?.projects ? (
        <div className="px-6 py-10 text-center text-sm text-slate-500">
          Loading test cycles...
        </div>
      ) : error ? (
        <div className="px-6 py-10 text-center text-sm text-red-600">
          {error}
        </div>
      ) : rows.length === 0 ? (
        <div className="px-6 py-10 text-center text-sm text-slate-500">
          No test cycles found.
        </div>
      ) : (
        rows.map((item, i) => (
          <TestCycleRow key={item.module + i} item={item} />
        ))
      )}
    </div>
  );
}