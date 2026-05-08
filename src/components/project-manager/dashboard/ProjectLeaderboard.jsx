"use client";

import { useEffect, useState } from "react";

export default function ProjectLeaderboard({ projects = [], modules = [] }) {
  const [sortedProjects, setSortedProjects] = useState([]);

  useEffect(() => {
    // Calculate progress for each project and sort by progress
    const projectsWithProgress = projects.map((p) => {
      const progress = calculateProgress(p);
      return { ...p, progress };
    });

    const sorted = projectsWithProgress.sort((a, b) => b.progress - a.progress);
    setSortedProjects(sorted.slice(0, 4)); // Top 4 projects
  }, [projects, modules]);

  const calculateProgress = (project) => {
    if (project.completion !== undefined) return project.completion;
    
    // Dynamically calculate from passed modules
    const projectModules = modules.filter(m => {
      const pid = (m.projectId?._id || m.projectId || m.project?._id || m.project)?.toString();
      return pid === project._id?.toString();
    });

    if (projectModules.length === 0) return 0;

    const completed = projectModules.filter(m => 
      m.status === "COMPLETED" || m.status === "APPROVED" || m.status === "approved"
    ).length;

    return Math.round((completed / projectModules.length) * 100);
  };

  return (
    <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-sm border border-gray-100 mt-6">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Project Delivery Rank
          </h3>
          <p className="text-sm text-gray-400">
            Current ranking based on delivery milestones
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-teal-50 border border-teal-100">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-pulse" />
          <span className="text-[10px] text-teal-700 font-bold uppercase tracking-wider">
            Live
          </span>
        </div>
      </div>

      <div className="space-y-8">
        {sortedProjects.length > 0 ? (
          sortedProjects.map((project, index) => (
            <LeaderboardItem
              key={project._id || index}
              rank={index + 1}
              title={project.name || "Unnamed Project"}
              percent={project.progress || 0}
              status={project.status}
            />
          ))
        ) : (
          <div className="py-10 text-center text-gray-400">
            No projects found
          </div>
        )}
      </div>
    </div>
  );
}

function LeaderboardItem({ rank, title, percent, status }) {
  const getProgressColor = () => {
    if (percent >= 80) return "bg-teal-500";
    if (percent >= 50) return "bg-cyan-400";
    return "bg-rose-400";
  };

  const getStatusBadge = () => {
    const statusLower = status?.toLowerCase();
    if (statusLower === "active" || statusLower === "in-progress") {
      return "bg-cyan-50 text-cyan-600 border-cyan-100";
    }
    if (statusLower === "completed") {
      return "bg-teal-50 text-teal-600 border-teal-100";
    }
    if (statusLower === "at-risk" || statusLower === "at_risk") {
      return "bg-amber-50 text-amber-600 border-amber-100";
    }
    if (statusLower === "blocked") {
      return "bg-rose-50 text-rose-600 border-rose-100";
    }
    return "bg-gray-50 text-gray-500 border-gray-100";
  };

  return (
    <div className="group">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-4">
          <span className="text-xl font-black text-gray-100 group-hover:text-gray-200 transition-colors w-6">
            0{rank}
          </span>
          <div>
            <p className="font-bold text-gray-800 text-sm leading-tight">{title}</p>
            {status && (
              <span className={`text-[10px] px-2 py-0.5 rounded-md border inline-block mt-1 font-bold uppercase tracking-tight ${getStatusBadge()}`}>
                {status}
              </span>
            )}
          </div>
        </div>
        <div className="text-right">
          <p className="text-base font-black text-gray-900 leading-none">{percent}%</p>
        </div>
      </div>

      <div className="w-full bg-gray-50 rounded-full h-2 overflow-hidden border border-gray-100">
        <div
          className={`${getProgressColor()} h-2 rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${Math.max(percent, 1.5)}%` }}
        />
      </div>
    </div>
  );
}