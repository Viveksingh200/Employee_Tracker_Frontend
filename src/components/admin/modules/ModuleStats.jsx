"use client";

import { Card, SectionHeader } from "../projects/ProjectWidgets";

export default function ModuleStats({ stats }) {
  return (
    <Card className="p-6">
      <SectionHeader
        title="Module Snapshot"
        subtitle="Current workload across all modules"
        right={
          <span className="bg-teal-50 text-teal-700 text-xs font-medium px-3 py-1 rounded-full">
            Updated 2 min ago
          </span>
        }
      />

      {/* Responsive Grid */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl bg-teal-50/60 border border-teal-50 p-5"
          >
            <p className="text-xs font-medium text-gray-500">{s.label}</p>

            <p className="mt-2 text-2xl font-semibold text-gray-900">
              {s.value}
            </p>

            {s.hint && (
              <p className="mt-2 text-xs text-gray-500">{s.hint}</p>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}