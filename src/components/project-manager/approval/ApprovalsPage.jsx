"use client";

import ApprovalHeader from "./ApprovalHeader";
import ApprovalsTable from "./ApprovalsTable";

export default function ApprovalsPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      <ApprovalHeader />
      <ApprovalsTable />
    </div>
  );
}
