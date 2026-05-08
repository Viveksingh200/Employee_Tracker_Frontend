"use client";

import { useState } from "react";
import { Search, Bell, LogOut, ChevronDown } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/store/slices/authSlice";
import { useRouter } from "next/navigation";

export default function DashboardTopbar({ onSearch, onFilterChange }) {
  const dispatch = useDispatch();
  const router = useRouter();
  const { user } = useSelector((state) => state.auth);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [showFilterMenu, setShowFilterMenu] = useState(false);

  const handleLogout = async () => {
    await dispatch(logout());
    router.push("/login");
  };

  const handleSearch = (value) => {
    setSearchQuery(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  const handleFilterChange = (filter) => {
    setSelectedFilter(filter);
    setShowFilterMenu(false);
    if (onFilterChange) {
      onFilterChange(filter);
    }
  };

  const filterOptions = [
    { value: "all", label: "All Projects" },
    { value: "active", label: "Active Projects" },
    { value: "completed", label: "Completed" },
    { value: "at-risk", label: "At Risk" },
    { value: "blocked", label: "Blocked" },
  ];

  return (
    <div className="fixed top-0 left-20 right-0 h-16 bg-white flex items-center justify-between px-4 sm:px-8 shadow-sm z-40">

      <div className="flex-shrink-0">
        <h1 className="text-lg sm:text-xl font-semibold leading-tight">Dashboard</h1>
        <p className="hidden xs:block text-[10px] sm:text-xs text-gray-500">Project Manager Insights</p>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 flex-1 mx-2 sm:mx-8 justify-center sm:justify-start">
        {/* Search Bar - Hidden on small mobile */}
        <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-xl flex-1 max-w-sm lg:max-w-md border border-transparent focus-within:border-teal-200 focus-within:bg-white transition-all">
          <Search size={16} className="mr-2 text-gray-400" />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            className="bg-transparent outline-none w-full text-sm placeholder:text-gray-400"
          />
        </div>

        {/* Filter Dropdown - Compact on mobile */}
        <div className="relative">
          <button
            onClick={() => setShowFilterMenu(!showFilterMenu)}
            className="flex items-center gap-1.5 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition text-[11px] sm:text-sm font-medium text-gray-700 bg-white"
          >
            <span className="max-w-[80px] sm:max-w-none truncate">
              {filterOptions.find(f => f.value === selectedFilter)?.label}
            </span>
            <ChevronDown size={14} className="text-gray-400" />
          </button>

          {showFilterMenu && (
            <div className="absolute top-full mt-2 right-0 bg-white border border-gray-100 rounded-xl shadow-xl py-2 z-50 min-w-[160px] sm:min-w-[200px] overflow-hidden">
              {filterOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleFilterChange(option.value)}
                  className={`w-full text-left px-4 py-2.5 hover:bg-teal-50 hover:text-teal-700 transition text-sm ${
                    selectedFilter === option.value 
                      ? "bg-teal-50 text-teal-600 font-semibold" 
                      : "text-gray-600"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-6 flex-shrink-0">
        <button
          onClick={handleLogout}
          className="bg-gray-50 text-gray-600 sm:bg-red-50 sm:text-red-600 px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[11px] sm:text-sm font-bold hover:bg-red-100 hover:text-red-700 transition active:scale-95"
        >
          Logout
        </button>
        
        <div className="w-8 h-8 sm:w-10 sm:h-10 bg-teal-500 rounded-xl flex items-center justify-center text-white font-bold text-xs sm:text-sm shadow-sm border border-teal-400">
          {user?.name?.charAt(0)?.toUpperCase() || "U"}
        </div>
      </div>
    </div>
  );
}