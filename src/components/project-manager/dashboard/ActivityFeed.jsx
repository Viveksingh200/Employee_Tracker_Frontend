"use client";

import { useEffect, useState } from "react";

export default function ActivityFeed({ approvals = [] }) {
  const [sortedApprovals, setSortedApprovals] = useState([]);

  useEffect(() => {
    // Sort approvals by most recent
    const sorted = [...approvals].sort((a, b) => {
      const dateA = new Date(a.createdAt || 0);
      const dateB = new Date(b.createdAt || 0);
      return dateB - dateA;
    });
    setSortedApprovals(sorted.slice(0, 5)); // Show top 5
  }, [approvals]);

  const getStatusColor = (type) => {
    if (type?.includes("completed") || type?.includes("module")) return "bg-green-500";
    if (type?.includes("fix") || type?.includes("bug")) return "bg-yellow-500";
    if (type?.includes("release") || type?.includes("test")) return "bg-red-500";
    return "bg-blue-500";
  };

  const getTimeAgo = (date) => {
    if (!date) return "Just now";
    const now = new Date();
    const then = new Date(date);
    const diff = Math.floor((now - then) / 1000);

    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-md border border-gray-100">
      <div className="flex justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Pending Approvals
          </h3>
          <p className="text-sm text-gray-400">
            {approvals.length} awaiting review
          </p>
        </div>
      </div>

      {sortedApprovals.length > 0 ? (
        sortedApprovals.map((item, index) => (
          <FeedItem
            key={item._id || index}
            color={getStatusColor(item.type || item.name)}
            title={item.projectName || item.name || "Project Update"}
            subtitle={item.type || "Approval pending"}
            time={getTimeAgo(item.createdAt)}
            priority={item.priority}
          />
        ))
      ) : (
        <div className="py-8 text-center">
          <p className="text-gray-500">No pending approvals</p>
        </div>
      )}
    </div>
  );
}

function FeedItem({ title, subtitle, time, color, priority }) {
  const priorityStyles = {
    high: "text-red-600 bg-red-50",
    medium: "text-yellow-600 bg-yellow-50",
    low: "text-green-600 bg-green-50",
  };

  const priorityClass = priorityStyles[priority?.toLowerCase()] || "text-blue-600 bg-blue-50";

  return (
    <div className="flex justify-between items-start py-4 border-b last:border-none hover:bg-gray-50 px-2 rounded transition">
      <div className="flex gap-3 flex-1">
        <span className={`w-2 h-2 rounded-full mt-2 ${color}`}></span>

        <div className="flex-1">
          <p className="font-medium text-gray-900 text-sm">{title}</p>
          <p className="text-xs text-gray-400">{subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {priority && (
          <span className={`text-xs px-2 py-1 rounded-full font-medium ${priorityClass}`}>
            {priority}
          </span>
        )}
        <span className="text-xs text-gray-400 whitespace-nowrap">{time}</span>
      </div>
    </div>
  );
}