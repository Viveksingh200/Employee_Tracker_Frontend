// Grid wrapper for stat cards

// active modules, pending modules, Hours Logged, Performance
// StatsCard → Responsible for one card only
// OverviewPanel → Responsible for stat section only.


"use client";

import StatsCard from "./StatsCard";

export default function OverviewPanel() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatsCard
        title="Active Modules"
        value="5"
        subtitle="2 due this week"
        badge="+2 New"
        badgeColor="bg-blue-100 text-blue-600"
      />

      <StatsCard
        title="Pending Reviews"
        value="3"
        subtitle="Needs attention"
        badge="Action"
        badgeColor="bg-orange-100 text-orange-600"
      />

      <StatsCard
  title="Hours Logged"
  value="32.5"
  subtitle="12% vs last week"
  trend="up"   // 👈 NEW PROP
  badge="On Track"
  badgeColor="bg-green-100 text-green-600"
/>

      <StatsCard
        title="Performance"
        value="9.2"
        subtitle="Weekly rating"
        badge="Top 10%"
        badgeColor="bg-purple-100 text-purple-600"
      />
    </div>
  );
}