"use client";

import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "@/store/slices/userSlice";
import { fetchModules } from "@/store/slices/moduleSlice";
import { fetchProjects } from "@/store/slices/projectSlice";
import PerformanceTableRow from "./PerformanceTableRow";
import { Calendar } from "lucide-react";
import Skeleton from "@/components/ui/Skeleton";

export default function PerformanceTable() {
  const [dateRange, setDateRange] = useState("Past 30 Days");

  const dispatch = useDispatch();
  const { users, loading: usersLoading } = useSelector((state) => state.users);
  const { items: modules, loading: modulesLoading } = useSelector((state) => state.modules);
  const { items: projects, loading: projectsLoading } = useSelector((state) => state.projects);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchModules());
    dispatch(fetchProjects());
  }, [dispatch]);

  const isLoading = usersLoading || modulesLoading || projectsLoading;

  // Filter performance data show only developers in projects managed by this user
  const performanceData = useMemo(() => {
    const currentUsers = Array.isArray(users) ? users : [];
    const currentModules = Array.isArray(modules) ? modules : [];
    const currentProjects = Array.isArray(projects) ? projects : [];

    if (!user || currentUsers.length === 0) return [];

    const currentUserId = user._id || user.id || user.uid;
    const currentUserName = user.name || user.userName || user.username;

    // 1. Find projects assigned to this manager (Ultra-Robust match)
    const managerProjects = currentProjects.filter((p) => {
      const pm = p.projectManager || p.assignedTo || p.manager;
      const pmId = (pm?._id || pm?.id || pm)?.toString();
      const pmName = (pm?.name || pm?.userName || pm?.username || pm?.fullName)?.toLowerCase();
      
      const isMeId = pmId === currentUserId?.toString();
      const isMeName = pmName === currentUserName?.toLowerCase();
      
      return isMeId || isMeName;
    });

    const managerProjectIds = managerProjects.map(p => p._id?.toString());

    // 2. Find developers assigned to these projects (Robust discovery)
    const teamMembers = currentUsers.filter(u => {
      const role = (u.role || "").toUpperCase();
      const isDeveloper = role === "DEVELOPER" || role === "SOFTWARE DEVELOPER" || role === "DEVELOPER";
      if (!isDeveloper) return false;

      // Check explicit project assignment
      const userProjects = Array.isArray(u.assignedProjects) ? u.assignedProjects : 
                           Array.isArray(u.projects) ? u.projects : [];
      const hasExplicitAssignment = userProjects.some(proj => {
        const projId = (proj?._id || proj?.id || proj)?.toString();
        return managerProjectIds.includes(projId);
      });

      if (hasExplicitAssignment) return true;

      // Fallback: Check if this user has any modules in the manager's projects
      const hasModulesInMyProjects = currentModules.some(m => {
        const moduleProjId = (m.projectId?._id || m.projectId || m.project?._id || m.project)?.toString();
        const assignedId = (m.assignedTo?._id || m.assignedTo?.id || m.assignedTo || m.developer?._id || m.developer?.id || m.developer)?.toString();
        return managerProjectIds.includes(moduleProjId) && assignedId === u._id?.toString();
      });

      return hasModulesInMyProjects;
    });

    return teamMembers.map((dev) => {
      // find modules assigned to this dev (Robust mapping)
      const devModules = currentModules.filter((m) => {
        const assignedId = (m.assignedTo?._id || m.assignedTo?.id || m.assignedTo || m.developer?._id || m.developer?.id || m.developer)?.toString();
        return assignedId === dev._id?.toString();
      });

      const total = devModules.length;
      let numericRating = 0;

      if (total > 0) {
        const completed = devModules.filter(
          (m) => {
            const s = (m.status || "").toUpperCase();
            return s === "COMPLETED" || s === "APPROVED" || s === "TESTING_COMPLETED";
          }
        ).length;

        const rate = completed / total;
        numericRating = rate * 10;
      }

      let status = "No Tasks";
      if (total > 0) {
        if (numericRating >= 8.5) status = "Top Rated";
        else if (numericRating >= 7) status = "Consistent";
        else if (numericRating >= 5) status = "Improving";
        else status = "Attention needed";
      }

      // find current project
      const activeModule = devModules.find((m) => m.status === "IN_PROGRESS");
      let currentProjectName = "Unassigned";
      if (activeModule) {
        const pId = typeof activeModule.project === "object" ? activeModule.project._id : activeModule.project;
        const proj = projects.find((p) => p._id === pId);
        if (proj) currentProjectName = proj.name;
      }

      const finalRating = total > 0 ? numericRating.toFixed(1) : 0;

      return {
        id: dev._id,
        employee: dev.name || dev.userName || "Unknown",
        uid: dev.employeeId || dev.uid || dev._id.slice(-6),
        role: "Software Developer", 
        project: currentProjectName,
        rating: parseFloat(finalRating),
        status: status,
      };
    });
  }, [users, modules, projects, user]);

  return (
    <div className="mt-8 px-6 lg:px-10 mb-12">
      <div className="bg-white rounded-t-3xl border border-gray-100 px-8 py-6 shadow-sm">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Team Performance Ratings
            </h2>
            <p className="text-sm text-gray-500 mt-1">Review your developers activity and performance</p>
          </div>
          <button className="flex items-center gap-2 bg-gray-50 hover:bg-gray-100 transition-colors border border-gray-100 px-4 py-2.5 rounded-xl text-sm font-medium">
            <Calendar size={16} className="text-gray-400" />
            <span>{dateRange}</span>
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="bg-white border-x border-b border-gray-100 rounded-b-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">EMPLOYEE</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">ROLE</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">CURRENT PROJECT</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest text-center">RATING / 10</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">STATUS</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, idx) => (
                  <tr key={idx}>
                    <td className="px-8 py-5"><Skeleton className="w-32 h-6" /></td>
                    <td className="px-8 py-5"><Skeleton className="w-24 h-5" /></td>
                    <td className="px-8 py-5"><Skeleton className="w-40 h-5" /></td>
                    <td className="px-8 py-5"><div className="flex justify-center"><Skeleton className="w-12 h-8 rounded-lg" /></div></td>
                    <td className="px-8 py-5"><Skeleton className="w-20 h-6 rounded-full" /></td>
                    <td className="px-8 py-5 text-right"><Skeleton className="w-16 h-8 rounded-lg ml-auto" /></td>
                  </tr>
                ))
              ) : performanceData.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-8 py-16 text-center text-gray-400">
                    <p className="text-lg font-medium">No performance data found</p>
                    <p className="text-sm">Assign projects/modules to see developer performance.</p>
                  </td>
                </tr>
              ) : (
                performanceData.map((row) => (
                  <PerformanceTableRow
                    key={row.id}
                    employee={row.employee}
                    uid={row.uid}
                    role={row.role}
                    project={row.project}
                    rating={row.rating}
                    status={row.status}
                  />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}