"use client";

import { Search, Plus, Bell } from "lucide-react";
import { useSelector } from "react-redux";

export default function UsersTopbar({ search, setSearch }) {
  const { user } = useSelector((s) => s.auth);

  return (
    <div className="fixed top-0 left-20 right-0 h-16 bg-white flex items-center justify-between px-8 shadow-sm z-40">
      <div>
        <h1 className="text-xl font-semibold">User Management</h1>
        <p className="text-sm text-slate-500">
          Manage project managers & employees
        </p>
      </div>

      {/* Search */}
      <div className="flex items-center bg-slate-100 px-4 py-2 rounded-xl w-72 focus-within:ring-2 focus-within:ring-teal-500">
        <Search size={16} className="mr-2 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users..."
          className="bg-transparent outline-none text-sm w-full"
        />
      </div>
      
        <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200">
          {user?.profilePhoto ? (
            <img
              src={`http://localhost:5000${user.profilePhoto}`}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-teal-500 text-white flex items-center justify-center text-sm font-semibold">
              {user?.name?.charAt(0)?.toUpperCase() || "A"}
            </div>
          )}
        </div>
      </div>
  );
}
