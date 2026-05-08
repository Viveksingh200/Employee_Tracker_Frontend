"use client";

import { Dot } from "lucide-react";

/* Reusable small UI */
export function Card({ children, className = "" }) {
  return (
    <div className={`bg-white rounded-2xl border border-gray-100 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function SectionHeader({ title, subtitle, right }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        {subtitle ? <p className="text-sm text-gray-500 mt-1">{subtitle}</p> : null}
      </div>
      {right ? <div className="shrink-0">{right}</div> : null}
    </div>
  );
}

export function Pill({ children, tone = "gray" }) {
  const tones = {
    gray: "bg-gray-100 text-gray-700",
    teal: "bg-teal-50 text-teal-700",
    green: "bg-green-50 text-green-700",
    amber: "bg-amber-50 text-amber-700",
    red: "bg-red-50 text-red-700",
    slate: "bg-slate-100 text-slate-700",
  };
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
        tones[tone] || tones.gray
      }`}
    >
      {children}
    </span>
  );
}

export function ProgressBar({ value = 0 }) {
  const safe = Math.max(0, Math.min(100, value));
  return (
    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
      <div className="h-full bg-teal-500 rounded-full" style={{ width: `${safe}%` }} />
    </div>
  );
}

/* Domain helpers */
function mapStatus(status) {

  const map = {

    PENDING: {
      label: "Pending",
      tone: "gray",
      dot: "text-gray-400",
    },

    IN_PROGRESS: {
      label: "In Progress",
      tone: "green",
      dot: "text-green-500",
    },

    UNDER_TESTING: {
      label: "Under Testing",
      tone: "amber",
      dot: "text-amber-500",
    },

    TESTING_COMPLETED: {
      label: "Testing Completed",
      tone: "teal",
      dot: "text-teal-500",
    },

    APPROVED: {
      label: "Approved",
      tone: "green",
      dot: "text-green-600",
    },

    COMPLETED: {
      label: "Completed",
      tone: "teal",
      dot: "text-teal-600",
    },

  };

  return map[status] || {
    label: "Unknown",
    tone: "gray",
    dot: "text-gray-400",
  };
}

function mapPriority(priority) {
  const map = { HIGH: "red", MEDIUM: "amber", LOW: "gray" };
  return map[priority] || "gray";
}

export function StatusBadge({ status }) {
  const s = mapStatus(status);
  return <Pill tone={s.tone}>{s.label}</Pill>;
}

export function PriorityBadge({ priority }) {
  return <Pill tone={mapPriority(priority)}>{priority}</Pill>;
}

function StatusDot({ status }) {
  const s = mapStatus(status);
  return <Dot size={26} className={s.dot} />;
}

/* Widgets */
export function PortfolioSnapshot({ stats }) {
  return (
    <Card className="p-6">
      <SectionHeader
        title="Portfolio Snapshot"
        subtitle="Current workload across all active projects"
        right={<Pill tone="teal">Updated 2 min ago</Pill>}
      />

      <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-teal-50/60 border border-teal-50 p-5">
            <p className="text-xs font-medium text-gray-500">{s.label}</p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">{s.value}</p>
            {s.hint ? <p className="mt-2 text-xs text-gray-500">{s.hint}</p> : null}
          </div>
        ))}
      </div>
    </Card>
  );
}

export function ProjectStatusSummary({ summary }) {
  return (
    <Card className="p-6">
      <SectionHeader
        title="Project Status Summary"
        subtitle="Quick view of status mix"
        right={<Pill tone="teal">Overview</Pill>}
      />

      <div className="mt-6 space-y-5">
        {summary.map((row) => (
          <div key={row.key} className="flex items-center gap-4">
            <StatusDot status={row.key} />
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">{row.title}</p>
              <p className="text-xs text-gray-500 mt-1">{row.subtitle}</p>
            </div>
            <div className="w-28">
              <ProgressBar value={row.percent} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function DeliveryOverview({ items }) {
  return (
    <Card className="p-6">
      <SectionHeader
        title="Project Delivery Overview"
        subtitle="Visual summary of progress by project"
        right={<Pill tone="teal">Project graph</Pill>}
      />

      <div className="mt-6 space-y-6">
        {items.map((it) => (
          <div key={it.id}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-gray-900">{it.title}</p>
                <p className="text-xs text-gray-500 mt-1">{it.subtitle}</p>
              </div>
              <Pill tone={it.badgeTone}>{it.badgeText}</Pill>
            </div>

            <div className="mt-3">
              <ProgressBar value={it.progress} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
