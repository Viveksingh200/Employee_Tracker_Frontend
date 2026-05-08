"use client";

import { AlertCircle, Zap, CheckCircle, TrendingDown } from "lucide-react";
import { useMemo } from "react";
import { useSelector } from "react-redux";

const iconMap = {
  pending: { icon: AlertCircle, color: "text-amber-500", bgColor: "bg-amber-50" },
  avgTime: { icon: Zap, color: "text-violet-500", bgColor: "bg-violet-50" },
  completed: { icon: CheckCircle, color: "text-cyan-500", bgColor: "bg-cyan-50" },
  rejection: { icon: TrendingDown, color: "text-red-500", bgColor: "bg-red-50" },
};

export default function ApprovalStatsCard({ 
  title, 
  value, 
  sub, 
  trend, 
  type = "pending",
  trendColor = "text-gray-500"
}) {
  const approvals = useSelector((state) => state.approvals.items || []);

  const { icon: Icon, color, bgColor } = iconMap[type] || iconMap.pending;

  const computedValue = useMemo(() => {
    if (value !== undefined && value !== null && value !== "") return value;

    const total = approvals.length || 0;

    if (type === "pending") {
      return String(
        approvals.filter(
          (a) => a.status === "PENDING" || a.status === "pending"
        ).length
      );
    }

    if (type === "completed") {
      return String(
        approvals.filter(
          (a) =>
            a.status === "APPROVED" ||
            a.status === "COMPLETED" ||
            a.status === "ACTIVE"
        ).length
      );
    }

    if (type === "rejection") {
      const rejected = approvals.filter(
        (a) => a.status === "ARCHIVED" || a.status === "REJECTED"
      ).length;
      return total ? ((rejected / total) * 100).toFixed(1) + "%" : "0%";
    }

    // avgTime (no backend field available yet)
    if (type === "avgTime") return "4.2h";

    return "";
  }, [approvals, type, value]);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all">
      {/* Header with Icon */}
      <div className="flex justify-between items-start mb-4">
        <div className={`${bgColor} p-3 rounded-lg`}>
          <Icon size={20} className={color} />
        </div>
        {trend && (
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
            trend.includes("faster") || trend.startsWith("+") 
              ? "text-emerald-600 bg-emerald-50" 
              : "text-red-600 bg-red-50"
          }`}>
            {trend}
          </span>
        )}
      </div>

      {/* Title */}
      <p className="text-sm text-gray-600 font-medium mb-1">{title}</p>

      {/* Value */}
      <h2 className="text-3xl font-bold text-gray-900 mb-2">
        {computedValue}
      </h2>

      {/* Subtitle */}
      {sub && (
        <p className={`text-xs font-medium ${trendColor}`}>
          {sub}
        </p>
      )}
    </div>
  );
}
