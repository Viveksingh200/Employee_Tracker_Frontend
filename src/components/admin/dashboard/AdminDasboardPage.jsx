"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchProjects, selectProjectStats } 
from "@/store/slices/projectSlice";

import { fetchUsers, selectTotalUsers }
from "@/store/slices/userSlice";

import { fetchWorklogs, selectTodayWorklogs }
from "@/store/slices/worklogSlice";

import { fetchModules } from "@/store/slices/moduleSlice";

import StatsCard from "./StatsCard";
import OverviewPanel from "./OverviewPanel";
import ActivityFeed from "./ActivityFeed";
import ProjectLeaderboard from "./ProjectLeaderboard";
import ModuleCompletion from "./ModuleCompletion";
import PageSkeleton from "@/components/ui/PageSkeleton";

export default function AdminDashboardPage() {
  const dispatch = useDispatch();

  // 🔥 Project Stats
  const projectStats = useSelector(selectProjectStats);

  // 🔥 Worklogs
  const todayWorklogs = useSelector(selectTodayWorklogs);

  // 🔥 Users
  const totalUsers = useSelector(selectTotalUsers);

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchUsers());
    dispatch(fetchWorklogs());
    dispatch(fetchModules());
  }, [dispatch]);

  const loadingProjects = useSelector((state) => state.projects.loading);
  const loadingUsers = useSelector((state) => state.users.loading);
  const loadingWorklogs = useSelector((state) => state.worklogs.loading);
  const loadingModules = useSelector((state) => state.modules.loading);

  if (loadingProjects || loadingUsers || loadingWorklogs || loadingModules) {
    return <PageSkeleton />;
  }

  return (
    <div className="mt-8 px-6 lg:px-10">
      {/* ===== TOP GRID ===== */}
      <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
        {/* LEFT SIDE */}
        <div className="lg:col-span-4 space-y-6">
          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            <StatsCard
  title="Active Projects"
  value={projectStats.inProgress}
  sub="Currently in progress"
  color="blue"
/>

<StatsCard
  title="Pending Approvals"
  value={projectStats.approvals}
  sub="Completed projects waiting approval"
  color="purple"
/>

<StatsCard
  title="Worklogs"
  value={todayWorklogs}
  sub="Hours logged today"
  color="green"
/>

<StatsCard
  title="Total Employees"
  value={totalUsers}
  sub="Across all projects"
  color="orange"
/>
          </div>

          {/* BAR + DONUT */}
          <OverviewPanel />

          {/* MODULE COMPLETION (FULL WIDTH UNDER CHARTS) */}
          <ModuleCompletion />
        </div>

        {/* RIGHT SIDE */}
        <div className="lg:col-span-2 space-y-6">
          <ActivityFeed />
          <ProjectLeaderboard />
        </div>
      </div>
    </div>
  );
}
