"use client";

import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export default function OverviewPanel({ projects = [], approvals = [], worklogs = [] }) {
  const [barData, setBarData] = useState([]);
  const [pieData, setPieData] = useState([]);

  useEffect(() => {
    // Generate bar chart data (last 7 days)
    const today = new Date();
    const last7Days = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const dayName = date.toLocaleDateString("en-US", { weekday: "short" });
      const dateStr = date.toDateString();
      
      // Count worklogs for this day
      const dayLogs = worklogs.filter((l) => {
        const logDate = new Date(l.date || l.createdAt);
        return logDate.toDateString() === dateStr;
      }).length;

      last7Days.push({
        day: dayName,
        value: dayLogs, 
      });
    }
    setBarData(last7Days);

    // Calculate approval statistics
    const approved = approvals.filter(
      (a) => a.status === "APPROVED" || a.status === "approved"
    ).length;
    const pending = approvals.filter(
      (a) => a.status === "PENDING" || a.status === "pending"
    ).length;
    const rejected = approvals.filter(
      (a) => a.status === "REJECTED" || a.status === "rejected"
    ).length;

    const total = approved + pending + rejected;

    setPieData([
      { name: "Approved", value: approved },
      { name: "Pending", value: pending },
      { name: "Rejected", value: rejected },
    ]);
  }, [projects, approvals, worklogs]);

  const COLORS = ["#10b981", "#f59e0b", "#ef4444"];
  const totalApprovals = pieData.reduce((sum, item) => sum + item.value, 0);
  const approvedCount = pieData.find(d => d.name === "Approved")?.value || 0;
  const approvedPercent =
    totalApprovals > 0
      ? Math.round((approvedCount / totalApprovals) * 100)
      : 0;

  // Visual fallback for Pie Chart if no data
  const chartData = totalApprovals > 0 
    ? pieData 
    : [{ name: "No Data", value: 1 }];
  const chartColors = totalApprovals > 0 
    ? COLORS 
    : ["#ccfbf1"]; // A much more visible teal ring for 0% state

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
              Normalized by squad size · Last 7 days
            </p>
          </div>

          <span className="text-xs px-3 py-1 rounded-full bg-teal-50 text-teal-600 font-medium w-fit">
            Live
          </span>
        </div>

        <div className="relative h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.9} />
                  <stop offset="100%" stopColor="#0d9488" stopOpacity={0.9} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis
                dataKey="day"
                tick={{ fill: "#9ca3af", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9ca3af", fontSize: 10 }}
              />
              <Tooltip 
                cursor={{ fill: '#f9fafb' }}
                contentStyle={{
                  backgroundColor: "#ffffff",
                  border: "none",
                  borderRadius: "12px",
                  boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                }}
              />
              <Bar
                dataKey="value"
                fill="url(#barGradient)"
                radius={[6, 6, 0, 0]}
                barSize={32}
                animationDuration={1500}
              >
                {barData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.value > 0 ? "url(#barGradient)" : "#f8fafc"}
                    stroke={entry.value > 0 ? "none" : "#e2e8f0"}
                    strokeDasharray={entry.value > 0 ? "0" : "4 4"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          
          {!barData.some(d => d.value > 0) && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-[10px] font-bold text-teal-600/40 bg-teal-50/50 px-4 py-2 rounded-full border border-teal-100/50 uppercase tracking-widest shadow-sm backdrop-blur-[2px]">
                Waiting for activity records
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ================= DONUT CARD ================= */}
      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-sm border border-gray-100 flex flex-col items-center">
        
        <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-6 text-center">
          Approval Status
        </h3>

        <div className="relative w-full">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={chartData}
                innerRadius={65}
                outerRadius={95}
                paddingAngle={totalApprovals > 0 ? 4 : 0}
                dataKey="value"
                stroke="none"
              >
                {chartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={chartColors[index % chartColors.length]} 
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <h2 className={`text-2xl sm:text-3xl font-black ${totalApprovals > 0 ? 'text-gray-900' : 'text-teal-600/30'}`}>
              {approvedPercent}%
            </h2>
            <p className="text-[10px] sm:text-[11px] font-bold text-gray-400 uppercase tracking-tighter">
              {totalApprovals > 0 ? 'Approved' : 'Pending Data'}
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 space-y-2 text-sm">
          {pieData.map((item, index) => (
            <LegendItem 
              key={item.name}
              color={COLORS[index]} 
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