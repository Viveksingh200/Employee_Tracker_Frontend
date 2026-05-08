"use client";

import { useMemo } from "react";
import { useSelector } from "react-redux";
import ApprovalStatsCard from "./ApprovalStatsCard";

export default function ApprovalHeader() {
  const approvals = useSelector((state) => state.approvals.items || []);

  const { pendingCount, completedCount, rejectionRate } = useMemo(() => {
    const total = approvals.length || 0;
    const pending = approvals.filter(
      (a) => a.status === "PENDING" || a.status === "pending"
    ).length;
    const rejected = approvals.filter(
      (a) => a.status === "ARCHIVED" || a.status === "REJECTED"
    ).length;
    const completed = approvals.filter(
      (a) =>
        a.status === "APPROVED" ||
        a.status === "COMPLETED" ||
        a.status === "ACTIVE"
    ).length;

    const rate = total ? ((rejected / total) * 100).toFixed(1) + "%" : "0%";

    return {
      pendingCount: pending,
      completedCount: completed || total,
      rejectionRate: rate,
    };
  }, [approvals]);

  return (
    <div className="mt-24 px-6 lg:px-10">
      {/* Title Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold text-gray-900">Approvals Center</h1>
          <span className="bg-cyan-100 text-cyan-700 text-xs font-bold px-3 py-1.5 rounded-full">
            {pendingCount} Pending
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <ApprovalStatsCard
          title="Pending Approval"
          value={String(pendingCount)}
          sub="Awaiting your decision"
          type="pending"
          trendColor="text-red-600"
        />
        <ApprovalStatsCard
          title="Avg. Approval Time"
          value="4.2h"
          sub="Based on recent activity"
          trend="12% faster"
          type="avgTime"
        />
        <ApprovalStatsCard
          title="Modules Completed"
          value={String(completedCount)}
          sub="This cycle"
          type="completed"
          trendColor="text-gray-600"
        />
        <ApprovalStatsCard
          title="Rejection Rate"
          value={rejectionRate}
          sub="Across recent approvals"
          trendColor="text-red-600"
          type="rejection"
        />
      </div>
    </div>
  );
}
