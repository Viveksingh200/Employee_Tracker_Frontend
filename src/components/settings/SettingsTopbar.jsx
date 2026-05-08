"use client";

import { Bell, LogOut, Settings } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/store/slices/authSlice";
import { useRouter } from "next/navigation";

export default function SettingsTopbar() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { user } = useSelector((state) => state.auth);

  const handleLogout = async () => {
    await dispatch(logout());
    router.push("/login");
  };

  return (
    <div className="fixed top-0 left-20 right-0 h-16 bg-white flex items-center justify-between px-6 md:px-8 shadow-sm z-40">

      {/* Left */}
      <div className="flex items-center gap-2 md:gap-3">
        <Settings className="text-teal-600" size={22} />
        <div>
          <h1 className="text-lg md:text-xl font-semibold">Settings</h1>
          <p className="text-xs md:text-sm text-gray-500 hidden md:block">
            Manage your profile & security
          </p>
        </div>
      </div>

      {/* Right */}
            <div className="flex items-center gap-6">
        {/* <Bell size={20} className="text-gray-600" /> */}
        
        <div className="flex flex-col items-end">
          <span className="text-sm font-semibold">{user?.name || "Admin User"}</span>
          <span className="text-xs text-gray-500 capitalize">{user?.role?.replace("_", " ") || "Admin"}</span>
        </div>
        
        <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200">
          {user?.profilePhoto ? (
            <img
              src={`http://localhost:5000${user.profilePhoto}`}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center text-sm font-medium">
              {user?.name?.charAt(0)?.toUpperCase() || "A"}
            </div>
          )}
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-50 text-red-600 px-3 py-2 rounded-xl text-sm font-medium flex items-center gap-2 hover:bg-red-100 transition"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  );
}