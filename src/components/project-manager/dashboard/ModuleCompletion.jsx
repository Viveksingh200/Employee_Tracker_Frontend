"use client";

import { useEffect, useState } from "react";

export default function ModuleCompletion({ modules = [], projects = [] }) {
  const [modulesByProject, setModulesByProject] = useState([]);

  useEffect(() => {
    // Group modules by project
    const grouped = {};

    modules.forEach((m) => {
      const pid = (m.projectId?._id || m.projectId || m.project?._id || m.project)?.toString();
      if (!pid) return;

      if (!grouped[pid]) {
        grouped[pid] = {
          projectName: (typeof m.projectId === 'object' ? m.projectId?.name : m.projectName) || (typeof m.project === 'object' ? m.project?.name : '') || "Unknown Project",
          modules: [],
        };
      }
      grouped[pid].modules.push(m);
    });

    // Calculate percentage and prepare data
    const data = Object.values(grouped).map((group) => {
      const completed = group.modules.filter(
        (m) => {
          const s = (m.status || "").toUpperCase();
          return s === "COMPLETED" || s === "APPROVED";
        }
      ).length;
      const total = group.modules.length || 1;
      const percent = Math.round((completed / total) * 100);

      return {
        title: group.projectName,
        percent,
        completed,
        total,
      };
    });

    setModulesByProject(data.slice(0, 4)); // Show top 4 projects
  }, [modules, projects]);

  return (
    <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-gray-100 mt-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-8">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Module Completion Status
          </h3>
          <p className="text-sm text-gray-400">
            Tracking delivery progress across active modules
          </p>
        </div>

        <button className="px-4 py-2 text-sm font-medium rounded-full border border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-all w-fit">
          View All Modules
        </button>
      </div>

      <div className="space-y-8">
        {modulesByProject.length > 0 ? (
          modulesByProject.map((item, index) => (
            <ModuleBar
              key={index}
              title={item.title}
              percent={item.percent}
              completed={item.completed}
              total={item.total}
            />
          ))
        ) : (
          <div className="py-12 flex flex-col items-center justify-center text-center">
            <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center mb-3">
              <span className="text-2xl">📋</span>
            </div>
            <p className="text-gray-500 font-medium">No active modules found</p>
            <p className="text-xs text-gray-400 mt-1">Modules will appear here once assigned to projects</p>
          </div>
        )}
      </div>
    </div>
  );
}

function ModuleBar({ title, percent, completed, total }) {
  const getBarColor = () => {
    if (percent >= 80) return "bg-teal-500";
    if (percent >= 50) return "bg-cyan-500";
    if (percent >= 25) return "bg-amber-400";
    return "bg-rose-500";
  };

  const getTrackColor = () => {
    if (percent >= 80) return "bg-teal-50";
    if (percent >= 50) return "bg-cyan-50";
    if (percent >= 25) return "bg-amber-50";
    return "bg-rose-50";
  };

  return (
    <div>
      <div className="flex justify-between items-end mb-3">
        <div>
          <p className="font-semibold text-gray-800 text-sm">{title}</p>
          <p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold mt-0.5">
            {completed} of {total} Units
          </p>
        </div>
        <div className="text-right">
          <span className="text-lg font-bold text-gray-900 leading-none">
            {percent}
            <span className="text-xs text-gray-400 ml-0.5">%</span>
          </span>
        </div>
      </div>

      <div className={`w-full ${getTrackColor()} rounded-full h-2.5 overflow-hidden`}>
        <div
          className={`${getBarColor()} h-2.5 rounded-full transition-all duration-1000 ease-out shadow-sm`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}