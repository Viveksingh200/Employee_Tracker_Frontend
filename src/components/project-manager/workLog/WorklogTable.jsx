"use client";

import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWorklogs } from "@/store/slices/worklogSlice";
import { fetchProjects } from "@/store/slices/projectSlice";
import WorklogRow from "./WorklogRow";
import Skeleton from "@/components/ui/Skeleton";

export default function WorklogTable() {
  const dispatch = useDispatch();
  const { logs, loading, error } = useSelector((state) => state.worklogs);
  const { items: projects } = useSelector((state) => state.projects);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchWorklogs());
    dispatch(fetchProjects());
  }, [dispatch]);

  // Filter logs to show only those belonging to projects where this manager is assigned
  const filteredLogs = useMemo(() => {
    const currentLogs = Array.isArray(logs) ? logs : [];
    const currentProjects = Array.isArray(projects) ? projects : [];

    if (!user || currentLogs.length === 0) return [];
    
    const currentUserId = user._id || user.id || user.uid;
    const currentUserName = user.name || user.userName || user.username;

    // Get IDs of projects where this manager is assigned (Ultra-Robust)
    const managerProjectIds = currentProjects.filter((p) => {
      const pm = p.projectManager || p.assignedTo || p.manager;
      const pmId = (pm?._id || pm?.id || pm)?.toString();
      const pmName = (pm?.name || pm?.userName || pm?.username || pm?.fullName)?.toLowerCase();
      
      const isMeId = pmId === currentUserId?.toString();
      const isMeName = pmName === currentUserName?.toLowerCase();
      
      return isMeId || isMeName;
    }).map(p => p._id?.toString());

    return currentLogs.filter(log => {
      const pid = (log.projectId?._id || log.projectId)?.toString();
      return managerProjectIds.includes(pid);
    });
  }, [logs, projects, user]);

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left whitespace-nowrap">
          <thead className="bg-gray-50/50 text-gray-400 text-[11px] uppercase tracking-widest font-bold border-b border-gray-100">
            <tr>
              <th className="px-8 py-5">Employee</th>
              <th className="px-8 py-5">Project</th>
              <th className="px-8 py-5">Module</th>
              <th className="px-8 py-5">Date</th>
              <th className="px-8 py-5">Summary</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100/50 text-gray-700">
            {loading ? (
              Array.from({ length: 5 }).map((_, idx) => (
                <tr key={idx}>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <Skeleton className="w-9 h-9 rounded-xl" />
                      <Skeleton className="w-24 h-4" />
                    </div>
                  </td>
                  <td className="px-8 py-5"><Skeleton className="w-32 h-6 rounded-lg" /></td>
                  <td className="px-8 py-5"><Skeleton className="w-24 h-6 rounded-lg" /></td>
                  <td className="px-8 py-5"><Skeleton className="w-20 h-4" /></td>
                  <td className="px-8 py-5"><Skeleton className="w-48 h-4 " /></td>
                </tr>
              ))
            ) : error ? (
              <tr>
                <td colSpan="5" className="px-8 py-12 text-center text-red-500 font-medium bg-red-50/30">
                  {error}
                </td>
              </tr>
            ) : filteredLogs?.length > 0 ? (
              filteredLogs.map((log) => (
                <WorklogRow key={log._id} log={log} />
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-8 py-16 text-center">
                  <div className="flex flex-col items-center justify-center text-gray-400">
                    <p className="font-medium text-lg">No worklogs found</p>
                    <p className="text-sm">Team activity will appear here once logged.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}