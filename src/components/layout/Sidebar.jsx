"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FolderKanban,
  Boxes,
  Users,
  ClipboardList,
  FileText,
  Settings,
  ChartNoAxesColumn,
  CircleCheckBig,
  BookOpen,
  Bug,
  DockIcon,
} from "lucide-react";

const roleMenus = {
  admin: [
    { name: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Projects", href: "/admin/projects", icon: FolderKanban },
    { name: "Modules", href: "/admin/modules", icon: Boxes },
    { name: "Users", href: "/admin/users", icon: Users },
    { name: "Worklogs", href: "/admin/worklogs", icon: FileText },
    { name: "Approvals", href: "/admin/approvals", icon: CircleCheckBig },
    { name: "Leaderboard", href: "/admin/leaderboard", icon: ChartNoAxesColumn },
    { name: "Testing", href: "/admin/testing", icon: Bug },
  ],

  "project-manager": [
    { name: "Dashboard", href: "/project-manager/dashboard", icon: LayoutDashboard },
    { name: "Projects", href: "/project-manager/projects", icon: FolderKanban },
    { name: "Modules", href: "/project-manager/modules", icon: Boxes },
    { name: "WorkLog", href: "/project-manager/worklogs", icon: FileText },
    { name: "Approval", href: "/project-manager/approval", icon: CircleCheckBig },
    { name: "Performance", href: "/project-manager/performance", icon: ChartNoAxesColumn },
    { name: "KtVault", href: "/project-manager/ktvault", icon: DockIcon },
  ],

  tester: [
    { name: "Dashboard", href: "/tester/dashboard", icon: LayoutDashboard },
    { name: "Projects", href: "/tester/Projects", icon: Boxes },
    { name: "Bugs", href: "/tester/Bugs", icon: ClipboardList },
    { name: "Leaderboard", href: "/tester/leaderboard", icon: ClipboardList },
  ],

  employee: [
    { name: "Dashboard", href: "/employee/dashboard", icon: LayoutDashboard },
    { name: "Modules", href: "/employee/modules", icon: ClipboardList },
    { name: "Worklogs", href: "/employee/worklogs", icon: FileText },
    { name: "KT Vault", href: "/project-manager/ktvault", icon: BookOpen },
    { name: "Report Card", href: "/employee/report-card", icon: FolderKanban },
    { name: "Bug Fix Mode", href: "/employee/bug-fix-mode", icon: Bug },
  ],
};

export default function Sidebar({ role }) {
  const pathname = usePathname();
  const roleMap = {
    IT_ADMIN: "admin",
    PROJECT_MANAGER: "project-manager",
    TESTER: "tester",
    DEVELOPER: "employee",
  };

  const mappedRole = roleMap[role] || role?.toLowerCase();
  const menu = roleMenus[mappedRole] || [];

  return (
    <aside className="fixed top-0 left-0 h-screen w-20 bg-linear-to-b from-teal-500 to-teal-600 flex flex-col items-center py-3 shadow-lg z-50">

      {/* Logo */}
      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-white font-bold text-lg mb-8">
        WD
      </div>

      {/* Menu */}
      <div className="flex flex-col gap-3 flex-1 overflow-y-auto items-center">

        {menu.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <div key={item.href} className="flex flex-col items-center">

              <Link
                href={item.href}
                className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all
                ${
                  isActive
                    ? "bg-white text-teal-600 shadow-md"
                    : "text-white/80 hover:bg-white/20 hover:text-white"
                }`}
              >
                <Icon size={20} />
              </Link>

              <p className="text-[10px] text-gray-200 text-center mt-1">
                {item.name}
              </p>

            </div>
          );
        })}

      </div>

      {/* Settings */}
      <div className="mt-auto mb-4 flex flex-col items-center">
        <Link href="/settings">
        <div className="w-10 h-10 flex items-center justify-center text-white/80 hover:bg-white/20 rounded-xl cursor-pointer transition">
          <Settings size={22} />
        </div>
        <p className="text-[10px] text-gray-200 font-semibold mt-1">Settings</p>
        </Link>
      </div>

    </aside>
  );
}