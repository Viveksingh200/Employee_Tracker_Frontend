"use client";

export default function PerformanceStatsCard({
  title,
  value,
  sub,
  icon,
  iconBg = "bg-gray-100",
  trendColor = "text-green-600",
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className={`${iconBg} p-3 rounded-lg`}>{icon}</div>
      </div>
      <p className="text-sm text-gray-600 font-medium mb-1">{title}</p>
      <h2 className="text-3xl font-bold text-gray-900 mb-2">{value}</h2>
      {sub && <p className={`text-xs font-medium ${trendColor}`}>{sub}</p>}
    </div>
  );
}