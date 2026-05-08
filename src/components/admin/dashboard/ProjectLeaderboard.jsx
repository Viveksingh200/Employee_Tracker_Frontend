"use client";

import { useSelector } from "react-redux";
import { selectProjectLeaderboard } from "@/store/slices/moduleSlice";

export default function ProjectLeaderboard() {

  const projects = useSelector(selectProjectLeaderboard);

  return (
    <div className="bg-white rounded-3xl p-8 shadow-md border border-gray-100 mt-6">
      
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Project Leaderboard
          </h3>
          <p className="text-sm text-gray-400">
            Top projects by delivery progress
          </p>
        </div>

        <span className="text-xs px-3 py-1 rounded-full bg-teal-50 text-teal-600 font-medium">
          Live Rank
        </span>
      </div>

      {projects.map((project, index) => (
        <LeaderboardItem
          key={index}
          title={project.title}
          percent={project.percent}
        />
      ))}

    </div>
  );
}

function LeaderboardItem({ title, percent }) {

  const getGradient = () => {
    if (percent >= 75)
      return "bg-gradient-to-r from-emerald-400 to-teal-500";
    if (percent >= 55)
      return "bg-gradient-to-r from-teal-400 to-cyan-500";
    return "bg-gradient-to-r from-amber-400 to-red-500";
  };

  return (
    <div className="mb-6 last:mb-0">

      <div className="flex justify-between text-sm mb-2">
        <p className="font-medium text-gray-800">{title}</p>
        <p className="text-gray-500">{percent}%</p>
      </div>

      <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
        <div
          className={`${getGradient()} h-2.5 rounded-full transition-all duration-700 ease-in-out`}
          style={{ width: `${percent}%` }}
        />
      </div>

    </div>
  );
}