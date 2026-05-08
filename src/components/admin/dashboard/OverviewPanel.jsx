"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { useSelector } from "react-redux";
import { selectWeeklyWorklogIntensity } from "@/store/slices/worklogSlice";
import { selectProjectStatusDistribution } from "@/store/slices/projectSlice";

const COLORS = [
  "#10b981", // Approved
  "#3b82f6", // In Progress
  "#f59e0b", // Testing
  "#8b5cf6", // Pending Approval
  "#ef4444", // Pending
];

export default function OverviewPanel() {

  const barData = useSelector(selectWeeklyWorklogIntensity);
  const pieData = useSelector(selectProjectStatusDistribution);

  // Calculate approved %
  const total = pieData.reduce((sum, item) => sum + item.value, 0);
  const approved = pieData.find(p => p.name === "Approved")?.value || 0;
  const approvedPercent = total ? Math.round((approved / total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

      {/* ================= BAR CARD ================= */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-sm border border-gray-100">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-gray-900">
              Daily Worklog Intensity
            </h3>
            <p className="text-xs sm:text-sm text-gray-400">
              Last 7 days activity
            </p>
          </div>

          <span className="text-xs px-3 py-1 rounded-full bg-teal-50 text-teal-600 font-medium w-fit">
            Live
          </span>
        </div>

        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={barData}>
            <XAxis
              dataKey="day"
              tick={{ fill: "#6b7280", fontSize: 12 }}
            />
            <Tooltip />
            <Bar
              dataKey="value"
              fill="#14b8a6"
              radius={[7, 7, 0, 0]}
              barSize={42}
            />
          </BarChart>
        </ResponsiveContainer>

      </div>

      {/* ================= DONUT CARD ================= */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-sm border border-gray-100 flex flex-col items-center">

        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-6 text-center">
          Project Status Distribution
        </h3>

        <div className="relative w-full">

          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={pieData}
                innerRadius={60}
                outerRadius={90}
                paddingAngle={4}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-900">
              {approvedPercent}%
            </h2>
            <p className="text-xs sm:text-sm text-gray-500">
              Approved
            </p>
          </div>

        </div>

        {/* Legend */}
        <div className="mt-6 space-y-2 text-sm">
          {pieData.map((item, index) => (
            <LegendItem
              key={item.name}
              color={COLORS[index % COLORS.length]}
              label={`${item.name} (${item.value})`}
            />
          ))}
        </div>

      </div>

    </div>
  );
}

function LegendItem({ color, label }) {
  return (
    <div className="flex items-center gap-2">
      <span
        className="w-3 h-3 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span className="text-gray-600 text-xs sm:text-sm">
        {label}
      </span>
    </div>
  );
}