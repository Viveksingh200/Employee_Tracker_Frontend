"use client";

import { useSelector } from "react-redux";

export default function ActivityFeed() {

  const projects = useSelector((state) => state.projects.items);

  const pendingApprovals = projects.filter(
    (p) => p.status === "TESTING_COMPLETED"
  );

  return (
    <div className="bg-white rounded-3xl p-8 shadow-md border border-gray-100">
      <div className="flex justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Pending Approvals
          </h3>
          <p className="text-sm text-gray-400">
            Ready for Admin Review
          </p>
        </div>
      </div>

      {pendingApprovals.length === 0 && (
        <p className="text-sm text-gray-400">
          No projects awaiting approval.
        </p>
      )}

      {pendingApprovals.map((project) => (
        <FeedItem
          key={project._id}
          color="bg-purple-500"
          title={project.name}
          subtitle="Testing completed"
          time={getTimeAgo(project.updatedAt)}
        />
      ))}
    </div>
  );
}

function FeedItem({ title, subtitle, time, color }) {
  return (
    <div className="flex justify-between items-start py-4 border-b last:border-none">
      <div className="flex gap-3">
        <span className={`w-2 h-2 rounded-full mt-2 ${color}`}></span>

        <div>
          <p className="font-medium text-gray-900 text-sm">{title}</p>
          <p className="text-xs text-gray-400">{subtitle}</p>
        </div>
      </div>

      <span className="text-xs text-gray-400">{time}</span>
    </div>
  );
}

/* Utility: Time Ago */
function getTimeAgo(date) {
  const now = new Date();
  const past = new Date(date);
  const diff = Math.floor((now - past) / 1000 / 60);

  if (diff < 60) return `${diff}m`;
  if (diff < 1440) return `${Math.floor(diff / 60)}h`;
  return `${Math.floor(diff / 1440)}d`;
}