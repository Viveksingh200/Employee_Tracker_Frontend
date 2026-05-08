"use client";

import { Search, Bell, LogOut, ChevronDown } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/store/slices/authSlice";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function PerformanceTopbar() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { user } = useSelector((state) => state.auth);
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = async () => {
    await dispatch(logout());
    router.push("/login");
  };

  return (
    <div className="fixed top-0 left-20 right-0 h-16 bg-white flex items-center justify-between px-8 shadow-sm z-40">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Performance Lab</h1>
      </div>

      <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-xl w-96">
        <Search size={18} className="mr-2 text-gray-400" />
        <input
          type="text"
          placeholder="Search employee..."
          className="bg-transparent outline-none w-full text-sm"
        />
      </div>

      <div className="flex items-center gap-6">
        <Bell size={20} className="text-gray-600" />
        <button
          onClick={handleLogout}
          className="bg-red-50 text-red-600 px-4 py-2 rounded-lg text-sm hover:bg-red-100 transition"
        >
          Logout
        </button>
        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-sm font-semibold">
          {user?.name?.charAt(0)?.toUpperCase() || "U"}
        </div>
      </div>
    </div>
  );
}