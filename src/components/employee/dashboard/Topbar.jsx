// title, Search, date selector, Profile, logout


"use client";
import { Search, CalendarDays } from "lucide-react";

export default function Topbar() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-4 rounded-b-md shadow-sm sticky top-0 z-50">

      {/* Left - Title */}
      <h1 className="text-xl font-semibold whitespace-nowrap">
        Employee Control Center
      </h1>

      {/* Center - Search */}
      <div className="flex-1 flex justify-center w-full">
        <div className="relative w-full max-w-md">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder="Search tasks, modules..."
            className="
      w-full
      pl-9 pr-4 py-2
      bg-gray-100
      border border-gray-200
      rounded-lg
      outline-none
      focus:bg-white
      focus:border-teal-600
      focus:ring-2
      focus:ring-teal-100
      transition-all
      duration-200
    "
          />

        </div>
      </div>

      {/* Right - Date + Profile */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-teal-50 px-3 py-2 rounded-lg text-sm">
          <CalendarDays size={16} />
          <span>Oct 16 - Oct 22</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-medium">Alex Carter</p>
            <p className="text-xs text-gray-500">Frontend Dev</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-gray-300" />
        </div>
      </div>
    </div>
  );
}