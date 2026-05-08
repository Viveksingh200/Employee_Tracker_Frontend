"use client";

import { useMemo } from "react";
import { useSelector } from "react-redux";
import { Users, Award, AlertCircle } from "lucide-react";
import PerformanceStatsCard from "./PerformanceStatsCard";

export default function PerformanceHeader() {
  const { users: allUsersData } = useSelector((state) => state.users);
  const { items: allModulesData } = useSelector((state) => state.modules);
  const { items: allProjectsData } = useSelector((state) => state.projects);
  const { user } = useSelector((state) => state.auth);

  const stats = useMemo(() => {
    const currentUsers = Array.isArray(allUsersData) ? allUsersData : [];
    const currentModules = Array.isArray(allModulesData) ? allModulesData : [];
    const currentProjects = Array.isArray(allProjectsData) ? allProjectsData : [];

    if (!user) return { avgRating: "0.0/10", topPerformerName: "N/A", topPerformerRate: "0/10 Rating", improvementCount: "0" };

    const currentUserId = user._id || user.id || user.uid;
    const currentUserName = user.name || user.userName || user.username;

    // 1. Find projects assigned to this manager (Ultra-Robust match)
    const managerProjectIds = currentProjects.filter((p) => {
      // Check both assignedTo and projectManager fields
      const pm = p.projectManager || p.assignedTo || p.manager;
      const pmId = (pm?._id || pm?.id || pm)?.toString();
      const pmName = (pm?.name || pm?.userName || pm?.username || pm?.fullName)?.toLowerCase();
      
      const isMeId = pmId === currentUserId?.toString();
      const isMeName = pmName === currentUserName?.toLowerCase();
      
      return isMeId || isMeName;
    }).map(p => p._id?.toString());

    // 2. Find developers assigned to these projects (Robust discovery)
    const developers = currentUsers.filter(u => {
      const role = (u.role || "").toUpperCase();
      const isDeveloper = role === "DEVELOPER" || role === "SOFTWARE DEVELOPER";
      if (!isDeveloper) return false;

      const userProjects = Array.isArray(u.assignedProjects) ? u.assignedProjects : 
                           Array.isArray(u.projects) ? u.projects : [];
      
      const hasExplicitAssignment = userProjects.some(proj => {
        const projId = (proj?._id || proj?.id || proj)?.toString();
        return managerProjectIds.includes(projId);
      });

      if (hasExplicitAssignment) return true;

      const hasModulesInMyProjects = currentModules.some(m => {
        const moduleProjId = (m.projectId?._id || m.projectId || m.project?._id || m.project)?.toString();
        const assignedId = (m.assignedTo?._id || m.assignedTo?.id || m.assignedTo || m.developer?._id || m.developer?.id || m.developer)?.toString();
        return managerProjectIds.includes(moduleProjId) && assignedId === u._id?.toString();
      });

      return hasModulesInMyProjects;
    });

    const performanceData = developers.map((dev) => {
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

        numericRating = (completed / total) * 10;
      }

      return {
        name: dev.name || dev.userName || "Unknown",
        rating: total > 0 ? parseFloat(numericRating.toFixed(1)) : 0,
        hasTasks: total > 0,
      };
    });

    // Only count people who actually have tasks towards averages & top performers
    const activeDevs = performanceData.filter(dev => dev.hasTasks);

    // Team Average
    const totalRatingVal = activeDevs.reduce((sum, dev) => sum + dev.rating, 0);
    const avgRating = activeDevs.length > 0 ? (totalRatingVal / activeDevs.length).toFixed(1) : "0.0";

    // Top Performer
    const topPerformer = activeDevs.length > 0
      ? activeDevs.reduce((prev, current) => (prev.rating > current.rating) ? prev : current)
      : { name: "N/A", rating: 0 };

    // Improvement Areas (< 6.0)
    const improvementAreas = activeDevs.filter(dev => dev.rating < 6.0 && dev.rating > 0).length;

    return {
      avgRating: `${avgRating}/10`,
      topPerformerName: topPerformer.name,
      topPerformerRate: `${topPerformer.rating}/10 Rating`,
      improvementCount: improvementAreas.toString(),
    };
  }, [allUsersData, allModulesData, allProjectsData, user]);

  return (
    <div className="mt-24 px-6 lg:px-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {/* Team Average */}
        <PerformanceStatsCard
          title="Team Average (All Time)"
          value={stats.avgRating}
          sub="Based on completed tasks"
          icon={<Users size={20} className="text-cyan-500" />}
          iconBg="bg-cyan-50"
          trendColor="text-green-600"
        />

        {/* Top Performer */}
        <PerformanceStatsCard
          title="Top Performer"
          value={stats.topPerformerName}
          sub={stats.topPerformerRate}
          icon={<Award size={20} className="text-amber-500" />}
          iconBg="bg-amber-50"
          trendColor="text-green-600"
        />

        {/* Improvement Areas */}
        <PerformanceStatsCard
          title="Improvement Areas"
          value={stats.improvementCount}
          sub="Employees below 6.0 rating"
          icon={<AlertCircle size={20} className="text-red-500" />}
          iconBg="bg-red-50"
          trendColor="text-red-600"
        />
      </div>
    </div>
  );
}