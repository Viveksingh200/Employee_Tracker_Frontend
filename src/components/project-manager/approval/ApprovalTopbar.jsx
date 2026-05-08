"use client";

import { Search, Bell, LogOut } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/store/slices/authSlice";
import { setSearch } from "@/store/slices/approvalSlice";
import { useRouter } from "next/navigation";

export default function ApprovalTopbar() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { user } = useSelector((state) => state.auth);
  const search = useSelector((state) => state.approvals.search);

  const handleLogout = async () => {
    await dispatch(logout());
    router.push("/login");
  };

  return (
    <div className="fixed top-0 left-20 right-0 h-16 bg-white flex items-center justify-between px-4 sm:px-8 shadow-sm z-40 border-b border-gray-100">
      
      <div className="flex-shrink-0">
        <h1 className="text-lg sm:text-xl font-semibold text-gray-900 leading-tight">Approvals Center</h1>
        <p className="hidden xs:block text-[10px] sm:text-xs text-gray-500">Manage pending module approvals</p>
      </div>

      <div className="flex-1 mx-2 sm:mx-8 flex justify-center sm:justify-start">
        <div className="hidden md:flex items-center bg-gray-50 px-4 py-2 rounded-xl w-full max-w-sm border border-gray-100 focus-within:border-teal-200 focus-within:bg-white transition-all">
          <Search size={16} className="mr-2 text-gray-400" />
          <input
            type="text"
            placeholder="Search modules..."
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            className="bg-transparent outline-none w-full text-sm placeholder:text-gray-400"
          />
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
