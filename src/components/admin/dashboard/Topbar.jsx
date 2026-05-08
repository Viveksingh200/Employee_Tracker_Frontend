"use client";

import { Search, Bell, LogOut } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/store/slices/authSlice";
import { useRouter } from "next/navigation";

export default function DashboardTopbar() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    await dispatch(logout());
    router.push("/login");
  };

  return (
    <div className="fixed top-0 left-20 right-0 h-16 bg-white flex items-center justify-between px-8 shadow-sm z-40">
      <div>
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <p className="text-sm text-gray-500">Live Admin Insights</p>
      </div>

      <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-xl w-96">
        <Search size={18} className="mr-2 text-gray-400" />
        <input
          type="text"
          placeholder="Search dashboard..."
          className="bg-transparent outline-none w-full text-sm"
        />
      </div>

      <div className="flex items-center gap-6">
        <Bell size={20} />
        <button
          onClick={handleLogout}
          className="bg-red-50 text-red-600 px-4 py-2 rounded-xl text-sm"
        >
          Logout
        </button>
        <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200">
          {user?.profilePhoto ? (
            <img
              src={`http://localhost:5000${user.profilePhoto}`}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center text-sm font-medium">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
