"use client";

import { useSelector } from "react-redux";
import {
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

export default function StatCards() {

  const stats = useSelector((state) => state.performance.stats) || {
  avgScore: 0,
  approvedModules: 0,
  activeModules: 0,
  activeEmployees: 0,
};

  const avgScore = Math.round(stats.avgScore * 10);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

      <StatCard
        title="Avg Performance Score"
        value={avgScore}
        suffix="/100"
        progress={avgScore}
      />

      <StatCard
        title="Approved Modules"
        value={stats.approvedModules}
        progress={Math.min(stats.approvedModules * 10, 100)}
      />

      <StatCard
        title="Active Modules"
        value={stats.activeModules}
        progress={Math.min(stats.activeModules * 10, 100)}
      />

      <StatCard
        title="Active Employees"
        value={stats.activeEmployees}
        progress={Math.min(stats.activeEmployees * 10, 100)}
      />

    </div>
  );
}

function StatCard({
  title,
  value,
  suffix,
  badge,
  positive = true,
  progress,
  sparkData,
  sparkColor,
  hideProgress,
}) {
  return (
    <div
      className="
      relative rounded-2xl
      bg-white/55 backdrop-blur-2xl
      border border-white/50
      shadow-[0_10px_40px_rgba(15,23,42,0.12)]
      overflow-hidden p-6
      transition-all duration-300
      hover:shadow-[0_16px_48px_rgba(15,23,42,0.18)]
    "
    >
      {/* Glass Reflection */}
      <div className="absolute inset-0 bg-linear-to-br from-white/40 via-white/10 to-transparent pointer-events-none rounded-2xl" />

      <div className="relative z-10">

        <div className="flex justify-between items-center">
          <p className="text-sm font-medium text-slate-600">
            {title}
          </p>

          {badge && (
            <span
              className={`text-xs px-3 py-1 rounded-full font-medium ${
                positive
                  ? "bg-emerald-100/80 text-emerald-700"
                  : "bg-red-100/80 text-red-600"
              }`}
            >
              {badge}
            </span>
          )}
        </div>

        <div className="flex justify-between items-end mt-6">
          <h2 className="text-3xl font-semibold text-slate-800">
            {value}
            {suffix && (
              <span className="text-lg text-slate-500 ml-1">
                {suffix}
              </span>
            )}
          </h2>

          {sparkData && (
            <div className="w-24 h-12 opacity-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sparkData}>
                  <Line
                    type="monotone"
                    dataKey="v"
                    stroke={sparkColor}
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        {!hideProgress && (
          <div className="w-full h-1.5 bg-white/50 rounded-full mt-6 overflow-hidden">
            <div
              className="h-full rounded-full bg-linear-to-r from-emerald-400 to-emerald-600"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

      </div>
    </div>
  );
}