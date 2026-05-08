"use client";

import PerformanceHeader from "./PerformanceHeader";
import PerformanceTable from "./PerformanceTable";

export default function PerformancePage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <PerformanceHeader />
      <PerformanceTable />
    </div>
  );
}