"use client";

import KTHeader from "./KTHeader";
import KTTable from "./KTTable";

export default function KTPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <KTHeader />
      <KTTable />
    </div>
  );
}