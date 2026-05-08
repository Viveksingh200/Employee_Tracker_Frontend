// Update this file to disable Add Worklog after 5:30 PM.

"use client";

import { isBefore530PM } from "./worklogUtils";

export default function WorklogTopbar({ openAdd }) {

  const canAdd = isBefore530PM();

  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">


      <button
        onClick={canAdd ? openAdd : null}
        disabled={!canAdd}
        className={`px-4 py-2 rounded-lg text-white
          ${canAdd ? "bg-teal-500 hover:bg-teal-600" : "bg-gray-400 cursor-not-allowed"}`}
      >
        + Add Worklog
      </button>

    </div>
  );
}