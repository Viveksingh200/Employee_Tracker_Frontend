// Main Worklog Page that combines all components.
// ✅Stores all data
// ✅ Controls modals
// ✅ Passes data to child components
// ✅ Handles user interactions

"use client";

import { useState } from "react";
import WorklogTopbar from "./WorklogTopbar";
import WorklogStats from "./WorklogStats";
import AddWorklog from "./AddWorklog";
import WorklogWeekFilter from "./WorklogWeekFilter";
import WorklogTable from "./WorklogTable";
import AddWorklogModal from "./AddWorklogModal";
import ViewWorklogModal from "./ViewWorklogModal";

export default function EmployeeWorklogPage() {

  // Stores all worklog entries
  const [logs, setLogs] = useState([
    {
      id: 1,
      date: "Oct 24, 2025",
      project: "FinTech Core",
      module: "Auth API",
      description: "Completed JWT validation logic",
      hours: 4.5,
      status: "Pending",
      managerComment: ""
    },
    {
      id: 2,
      date: "Oct 23, 2025",
      project: "Cloud Migration",
      module: "Schema Design",
      description: "Drafted initial schema",
      hours: 6,
      status: "Approved",
      managerComment: ""
    },
    {
      id: 3,
      date: "Oct 22, 2025",
      project: "FinTech Core",
      module: "API Documentation",
      description: "Updated swagger docs",
      hours: 3.5,
      status: "Rejected",
      managerComment: "Please improve documentation clarity"
    }
  ]);

  const [showAdd, setShowAdd] = useState(false);//Add Worklog popup
  const [selected, setSelected] = useState(null);//Which log is selected for viewing--> when we lick on eye symbol

  return (

    <div className="space-y-6 ">

      {/* ✅ TOP NAVBAR FIRST */}
      <WorklogTopbar />

      {/* alternate method for topbar */}
      {/* <WorklogTopbar openAdd={() => setShowAdd(true)} /> */}



      {/* Warning */}
      <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded">
        ⚠ Worklog must be submitted before <b>5:30 PM</b>. After this time editing is disabled.
      </div>

      <WorklogStats logs={logs} />

      {/* Week Filter + Add Button Row */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <WorklogWeekFilter />
        <AddWorklog openAdd={() => setShowAdd(true)} />
      </div>


      <WorklogTable
        logs={logs}
        setSelected={setSelected}
      />

      {showAdd && (
        <AddWorklogModal
          close={() => setShowAdd(false)}
          setLogs={setLogs}
        />
      )}

      {selected && (
        <ViewWorklogModal
          log={selected}
          close={() => setSelected(null)}
        />
      )}

    </div>
  );
}