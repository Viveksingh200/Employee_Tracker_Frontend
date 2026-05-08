"use client";

import { Search, Bell } from "lucide-react";
import { useState } from "react";

export default function ModulesTopbar() {
  const [open, setOpen] = useState(false);

  // Dummy notifications (later from backend)
  const notifications = [
    {
      id: 1,
      message: "New module assigned: Payment API Integration",
      time: "2 min ago",
    },
  ];

  return (
    <div className="bg-white px-8 py-4 rounded-2xl shadow-sm">
      <div className="grid grid-cols-3 items-center">

        {/* LEFT - TITLE */}
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            My Assigned Modules
          </h1>
        </div>

        {/* CENTER - SEARCH */}
        <div className="flex justify-center">
          <div className="relative w-96">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search modules..."
              className="
                w-full
                pl-11 pr-4 py-2.5
                bg-gray-100
                rounded-xl
                border border-transparent
                outline-none
                focus:bg-white
                focus:border-teal-400
                transition
              "
            />
          </div>
        </div>

        {/* RIGHT - NOTIFICATION + PROFILE */}
        <div className="flex justify-end items-center gap-6 relative">

          {/* 🔔 Notification Bell */}
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="relative"
            >
              <Bell size={22} className="text-gray-600" />

              {/* Badge */}
              {notifications.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                  {notifications.length}
                </span>
              )}
            </button>

            {/* Dropdown */}
            {open && (
              <div className="absolute right-0 mt-3 w-80 bg-white border rounded-xl shadow-lg p-4 z-50">
                <h3 className="text-sm font-semibold mb-3">
                  Notifications
                </h3>

                {notifications.length === 0 ? (
                  <p className="text-sm text-gray-500">
                    No new notifications
                  </p>
                ) : (
                  notifications.map((note) => (
                    <div
                      key={note.id}
                      className="mb-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer"
                    >
                      <p className="text-sm text-gray-800">
                        {note.message}
                      </p>
                      <p className="text-xs text-gray-400">
                        {note.time}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* PROFILE */}
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-semibold text-gray-800">
                Rahul Mehta
              </p>
              <p className="text-xs text-gray-500">
                Developer
              </p>
            </div>

            <img
              src="https://i.pravatar.cc/40?img=12"
              alt="profile"
              className="w-10 h-10 rounded-full object-cover"
            />
          </div>

        </div>

      </div>
    </div>
  );
}