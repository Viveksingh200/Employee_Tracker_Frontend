"use client";
import { useState } from "react";

export default function ModuleActionDropdown({ module, onView }) {
  const [open, setOpen] = useState(false);

  const isCompleted = module.progress === 100;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="px-3 py-1 bg-gray-100 rounded-md hover:bg-gray-200"
      >
        ⋮
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-md z-10">
          
          <button
            onClick={() => {
              onView(module);
              setOpen(false);
            }}
            className="block w-full text-left px-4 py-2 hover:bg-gray-100"
          >
            View
          </button>

          {!isCompleted && (
            <div className="block px-4 py-2 text-blue-600">
              In Progress
            </div>
          )}

          {isCompleted && (
            <div className="block px-4 py-2 text-green-600">
              Completed
            </div>
          )}
        </div>
      )}
    </div>
  );
}