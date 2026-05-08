"use client";

import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import StatsCard from "./StatsCard";
import ActivityFeed from "./ActivityFeed";
import ProjectLeaderboard from "./ProjectLeaderboard";
import ModuleCompletion from "./ModuleCompletion";
import OverviewPanel from "./OverviewPanel";
import { fetchProjects } from "@/store/slices/projectSlice";
import { fetchApprovals } from "@/store/slices/approvalSlice";
import { fetchModules } from "@/store/slices/moduleSlice";
import { fetchWorklogs } from "@/store/slices/worklogSlice";
import { fetchUsers } from "@/store/slices/userSlice";
import Skeleton from "@/components/ui/Skeleton";

export default function ProjectDashboardPage({ searchQuery = "", filterType = "all" }) {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [dashboardStats, setDashboardStats] = useState({
    totalProjects: 0,
    pendingApprovals: 0,
    totalWorklogs: 0,
    totalEmployees: 0,
    projectsAtRisk: 0,
    blockedProjects: 0,
  });

  const { user } = useSelector((state) => state.auth);
  const { items: projectsData, loading: projectsLoading } = useSelector((state) => state.projects);
  const { items: approvalsData, loading: approvalsLoading } = useSelector((state) => state.approvals);
  const { items: modulesData, loading: modulesLoading } = useSelector((state) => state.modules);
  const { logs: worklogsData, loading: worklogsLoading } = useSelector((state) => state.worklogs);

  const allProjects = Array.isArray(projectsData) ? projectsData : [];
  const allApprovals = Array.isArray(approvalsData) ? approvalsData : [];
  const allModules = Array.isArray(modulesData) ? modulesData : [];
  const allWorklogs = Array.isArray(worklogsData) ? worklogsData : [];

  // Fetch initial data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        await Promise.all([
          dispatch(fetchProjects()),
          dispatch(fetchApprovals()),
          dispatch(fetchModules()),
          dispatch(fetchWorklogs()),
          dispatch(fetchUsers()), 
        ]);
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [dispatch]);

  // FILTER DATA BY MANAGER
  const filteredData = useMemo(() => {
    if (!user) return { projects: [], approvals: [], modules: [], worklogs: [] };

    // Support both ID and Name-based filtering for maximum compatibility
    const projects = allProjects.filter((p) => {
      const currentUserId = user._id || user.id || user.uid;
      const currentUserName = user.name || user.userName || user.username;
      
      const pm = p.projectManager || p.assignedTo || p.manager;
      const pmId = (pm?._id || pm?.id || pm)?.toString();
      const pmName = (pm?.name || pm?.userName || pm?.username || pm?.fullName)?.toLowerCase();

      const isMeId = pmId === currentUserId?.toString();
      const isMeName = pmName === currentUserName?.toLowerCase();
      
      return isMeId || isMeName;
    });

    const projectIds = projects.map(p => (p._id || p.id)?.toString()).filter(Boolean);

    const approvals = allApprovals.filter((a) => {
      const pid = (a.projectId?._id || a.projectId || a.project?._id || a.project)?.toString();
      return projectIds.includes(pid);
    });

    const modules = allModules.filter((m) => {
      const pid = (m.projectId?._id || m.projectId || m.project?._id || m.project)?.toString();
      return projectIds.includes(pid);
    });

    const worklogs = allWorklogs.filter((l) => {
      const pid = (l.projectId?._id || l.projectId || l.project?._id || l.project)?.toString();
      return projectIds.includes(pid);
    });

    return { projects, approvals, modules, worklogs };
  }, [allProjects, allApprovals, allModules, allWorklogs, user]);

  // Recalculate stats when data changes
  useEffect(() => {
    const { projects, approvals, worklogs } = filteredData;
    
    const pendingApprovals = approvals?.filter(
      (a) => a.status === "PENDING" || a.status === "pending"
    ).length || 0;

    const atRiskProjects = projects?.filter(
      (p) => p.status === "AT_RISK" || p.status === "at-risk"
    ).length || 0;

    const blockedProjects = projects?.filter(
      (p) => p.status === "BLOCKED" || p.status === "blocked"
    ).length || 0;

    setDashboardStats({
      totalProjects: projects?.length || 0,
      pendingApprovals,
      totalWorklogs: worklogs?.length || 0,
      totalEmployees: new Set(projects?.flatMap((p) => p.assignedTo || [])).size || 0,
      projectsAtRisk: atRiskProjects,
      blockedProjects: blockedProjects,
    });
  }, [filteredData]);

  // Filter projects based on search and filter
  const getFilteredProjects = () => {
    let filtered = filteredData.projects;

    // Apply filter type
    if (filterType !== "all") {
      filtered = filtered.filter((p) => {
        const status = p.status?.toLowerCase() || "";
        if (filterType === "active") return status === "active" || status === "in-progress";
        if (filterType === "completed") return status === "completed";
        if (filterType === "at-risk") return status === "at-risk" || status === "at_risk";
        if (filterType === "blocked") return status === "blocked";
        return true;
      });
    }

    // Apply search query
    if (searchQuery) {
      filtered = filtered.filter((p) =>
        p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  if (loading || projectsLoading || approvalsLoading || modulesLoading || worklogsLoading) {
    return (
      <div className="mt-24 px-6 lg:px-10 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          <Skeleton className="h-32 rounded-3xl" />
          <Skeleton className="h-32 rounded-3xl" />
          <Skeleton className="h-32 rounded-3xl" />
          <Skeleton className="h-32 rounded-3xl" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
          <div className="lg:col-span-4 space-y-6">
             <Skeleton className="h-[400px] rounded-3xl" />
             <Skeleton className="h-[300px] rounded-3xl" />
          </div>
          <div className="lg:col-span-2 space-y-6">
             <Skeleton className="h-[350px] rounded-3xl" />
             <Skeleton className="h-[350px] rounded-3xl" />
          </div>
        </div>
      </div>
    );
  }

  const filteredProjectsForView = getFilteredProjects();

  return (
    <div className="mt-24 px-6 lg:px-10">
      {/* ===== TOP GRID ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
        {/* LEFT SIDE */}
        <div className="lg:col-span-4 space-y-6">
          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            <StatsCard
              title="My Projects"
              value={dashboardStats.totalProjects}
              sub={`${dashboardStats.projectsAtRisk} at risk • ${dashboardStats.blockedProjects} blocked`}
              trend={dashboardStats.totalProjects > 0 ? "+12%" : "0%"}
              badge={`+${dashboardStats.totalProjects}`}
            />
            <StatsCard
              title="Approvals"
              value={dashboardStats.pendingApprovals}
              sub="Pending decision"
              trend={dashboardStats.pendingApprovals > 0 ? "-8%" : "✓"}
              badge={dashboardStats.pendingApprovals > 0 ? "Urgent" : "Clear"}
            />
            <StatsCard
              title="Worklogs"
              value={dashboardStats.totalWorklogs}
              sub="Hours logged today"
              trend="+19%"
              badge="Peak"
            />
            <StatsCard
              title="Total Employees"
              value={dashboardStats.totalEmployees || 0}
              sub="Across all projects"
              badge="Headcount"
            />
          </div>

          {/* BAR + DONUT */}
          <OverviewPanel 
            projects={filteredProjectsForView}
            approvals={filteredData.approvals}
            worklogs={filteredData.worklogs}
          />

          {/* MODULE COMPLETION (FULL WIDTH UNDER CHARTS) */}
          <ModuleCompletion 
            modules={filteredData.modules}
            projects={filteredProjectsForView}
          />
        </div>

        {/* RIGHT SIDE */}
        <div className="lg:col-span-2 space-y-6">
          <ActivityFeed 
            approvals={filteredData.approvals.filter((a) => a.status === "PENDING" || a.status === "pending")}
          />
            <ProjectLeaderboard
              projects={filteredProjectsForView}
              modules={filteredData.modules}
            />
        </div>
      </div>
    </div>
  );
}
