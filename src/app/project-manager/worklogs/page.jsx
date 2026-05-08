"use client";

import { useState } from "react";

import WorklogTopbar from "@/components/project-manager/workLog/WorklogTopbar";
import WorklogHeader from "@/components/project-manager/workLog/WorklogHeader";
import WorklogFilters from "@/components/project-manager/workLog/WorklogFilters";
import WorklogTable from "@/components/project-manager/workLog/WorklogTable";
import AddWorklogModal from "@/components/project-manager/workLog/AddWorklogModal";

export default function WorklogsPage() {
  return (
    <div className=" flex flex-col min-h-screen bg-gray-100 pt-20">

      {/* Topbar */}
      <WorklogTopbar />

      {/* Page Content */}
      <div className="p-6 space-y-6">

        <WorklogHeader />

        <WorklogFilters />

        <WorklogTable />

      </div>

    </div>
  );
}