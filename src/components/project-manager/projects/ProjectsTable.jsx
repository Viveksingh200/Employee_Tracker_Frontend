"use client";

import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects } from "@/store/slices/projectSlice";
import ProjectRow from "./ProjectRow";
import Skeleton from "@/components/ui/Skeleton";

export default function ProjectsTable() {
  const dispatch = useDispatch();
  const { items: projects, loading } = useSelector((state) => state.projects);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const managerProjects = useMemo(() => {
    const currentProjects = Array.isArray(projects) ? projects : [];
    if (!user) return [];

    const currentUserId = user._id || user.id || user.uid;
    const currentUserName = user.name || user.userName || user.username;

    return currentProjects.filter((project) => {
      const pm = project.projectManager || project.assignedTo || project.manager;
      const pmId = (pm?._id || pm?.id || pm)?.toString();
      const pmName = (pm?.name || pm?.userName || pm?.username || pm?.fullName)?.toLowerCase();
      
      const isMeId = pmId === currentUserId?.toString();
      const isMeName = pmName === currentUserName?.toLowerCase();
      
      return isMeId || isMeName;
    });
  }, [projects, user]);

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-50/50 text-gray-400 text-[11px] uppercase tracking-widest font-bold border-b border-gray-100">
            <tr>
              <th className="px-8 py-5">Project Name</th>
              <th className="px-8 py-5">Manager</th>
              <th className="px-8 py-5">Start Date</th>
              <th className="px-8 py-5">Deadline</th>
              <th className="px-8 py-5">Team Composition</th>
              <th className="px-8 py-5">Priority</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100/50">
            {loading ? (
              Array.from({ length: 5 }).map((_, idx) => (
                <tr key={idx}>
                   <td className="px-8 py-5"><Skeleton className="w-40 h-5" /></td>
                   <td className="px-8 py-5"><Skeleton className="w-24 h-5" /></td>
                   <td className="px-8 py-5"><Skeleton className="w-20 h-5" /></td>
                   <td className="px-8 py-5"><Skeleton className="w-20 h-5" /></td>
                   <td className="px-8 py-5"><Skeleton className="w-32 h-8" /></td>
                   <td className="px-8 py-5"><Skeleton className="w-16 h-6 rounded-full" /></td>
                   <td className="px-8 py-5 text-right"><Skeleton className="w-24 h-9 rounded-xl ml-auto" /></td>
                </tr>
              ))
            ) : managerProjects.length > 0 ? (
              managerProjects.map((project) => (
                <ProjectRow key={project._id} project={project} />
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-16 text-gray-400">
                  <p className="text-lg font-medium">No projects found</p>
                  <p className="text-sm">You haven't been assigned to any projects yet.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}