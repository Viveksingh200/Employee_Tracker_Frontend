"use client";

import { Search, LogOut } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/store/slices/authSlice";
import { usePathname, useRouter } from "next/navigation";

export default function Topbar({ role }) {
  const dispatch = useDispatch();
  const router = useRouter();
  const { user } = useSelector((state) => state.auth);
  const pathname = usePathname();

  if (role !== "admin") return null;

  const handleLogout = async () => {
    await dispatch(logout());
    router.push("/login");
  };

  const pageDetails = {
    "/admin/dashboard": { title: "Dashboard", subtitle: "Live Admin Insights" },
    "/admin/projects": { title: "Projects", subtitle: "Manage All Projects" },
    "/admin/modules": { title: "Modules", subtitle: "Manage Modules" },
    "/admin/users": { title: "Users", subtitle: "Manage System Users" },
    "/admin/worklogs": { title: "Worklogs", subtitle: "Employee Worklogs" },
    "/admin/approvals": { title: "Approvals", subtitle: "Pending Approvals" },
    "/admin/leaderboard": { title: "Leaderboard", subtitle: "Employee Performance" },
    "/admin/testing": { title: "Testing", subtitle: "Testing & QA" },
  };

  const currentPathDetails = pageDetails[pathname] || { title: "Admin Portal", subtitle: "Management" };

  return (
    <div className="fixed top-0 left-20 right-0 h-16 bg-white flex items-center justify-between px-8 shadow-sm z-40">
      <div>
        <h1 className="text-xl font-semibold capitalize">{currentPathDetails.title}</h1>
        <p className="text-sm text-gray-500">{currentPathDetails.subtitle}</p>
      </div>

      <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-xl w-96">
        <Search size={18} className="mr-2 text-gray-400" />
        <input
          type="text"
          placeholder={`Search ${currentPathDetails.title.toLowerCase()}...`}
          className="bg-transparent outline-none w-full text-sm"
        />
      </div>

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
