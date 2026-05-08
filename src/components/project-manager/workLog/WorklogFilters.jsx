"use client";

import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects } from "@/store/slices/projectSlice";
import { fetchUsers } from "@/store/slices/userSlice";

export default function WorklogFilters() {
  const dispatch = useDispatch();

  const { items: allProjects } = useSelector((state) => state.projects);
  const { users: allUsers } = useSelector((state) => state.users);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchUsers());
  }, [dispatch]);

  // Filter projects by manager (Ultra-Robust)
  const managerProjects = useMemo(() => {
    return allProjects.filter((p) => {
      const currentUserId = user?._id || user?.id || user?.uid;
      const currentUserName = user?.name || user?.userName || user?.username;
      
      const pm = p.projectManager || p.assignedTo || p.manager;
      const pmId = (pm?._id || pm?.id || pm)?.toString();
      const pmName = (pm?.name || pm?.userName || pm?.username || pm?.fullName)?.toLowerCase();

      const isMeId = pmId === currentUserId?.toString();
      const isMeName = pmName === currentUserName?.toLowerCase();
      
      return isMeId || isMeName;
    });
  }, [allProjects, user]);

  const managerProjectIds = managerProjects.map(p => p._id?.toString());

  // Filter developers in those projects
  const teamEmployees = useMemo(() => {
    return allUsers.filter(u => 
      u.role === "DEVELOPER" && 
      (u.assignedProjects?.some(id => managerProjectIds.includes(id?.toString())) || 
       u.projects?.some(id => managerProjectIds.includes(id?.toString())))
    );
  }, [allUsers, managerProjectIds]);

  return (
    <div className="bg-white border border-gray-100 shadow-sm rounded-3xl p-6 mb-6 flex flex-wrap items-center gap-6">

      <div className="flex flex-col gap-1.5 flex-1 min-w-[150px]">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Date Range</label>
        <select className="border border-gray-100 bg-gray-50/50 shadow-sm rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-700 outline-none focus:ring-4 focus:ring-cyan-500/5 focus:border-cyan-500/50 transition-all cursor-pointer">
          <option>Today</option>
          <option>This Week</option>
          <option>This Month</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Project</label>
        <select className="border border-gray-100 bg-gray-50/50 shadow-sm rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-700 outline-none focus:ring-4 focus:ring-cyan-500/5 focus:border-cyan-500/50 transition-all cursor-pointer">
          <option value="">All My Projects</option>
          {managerProjects?.map((project) => (
            <option key={project._id} value={project._id}>
              {project.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-1.5 flex-1 min-w-[200px]">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest px-1">Team Member</label>
        <select className="border border-gray-100 bg-gray-50/50 shadow-sm rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-700 outline-none focus:ring-4 focus:ring-cyan-500/5 focus:border-cyan-500/50 transition-all cursor-pointer">
          <option value="">All Team Members</option>
          {teamEmployees?.map((emp) => (
            <option key={emp._id} value={emp._id}>
              {emp.name || emp.userName}
            </option>
          ))}
        </select>
      </div>

    </div>
  );
}