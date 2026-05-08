"use client";

import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function RoleLayout({ role, children }) {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Sidebar role={role} />
      <Topbar role={role} />
      
      <div className={`ml-20 flex flex-col ${role === 'admin' ? 'pt-16' : ''}`}>
        <main className="">
          {children}
        </main>
      </div>
    </div>
  );
}
