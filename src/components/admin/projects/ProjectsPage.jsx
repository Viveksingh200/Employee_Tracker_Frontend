"use client";

import { useMemo, useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import ProjectsTable from "./ProjectsTable";
// import ProjectsTopbar from "./ProjectsTopbar";
import AddProjectModal from "./AddProjectModal";
import ProjectsWaitingApproval from "./ProjectsWaitingApproval";

import {
  PortfolioSnapshot,
  ProjectStatusSummary,
  DeliveryOverview,
} from "./ProjectWidgets";

import {
  fetchProjects,
  createProject,
  selectProjectDashboardStats,
  selectProjectStatusDistribution,
  selectProjectDeliveryOverview,
} from "@/store/slices/projectSlice";

import { fetchUsers, selectTotalUsers } from "@/store/slices/userSlice";
import PageSkeleton from "@/components/ui/PageSkeleton";

export default function ProjectsPage() {
  const dispatch = useDispatch();

  const projects = useSelector((state) => state.projects.items);
  const projectStats = useSelector(selectProjectDashboardStats);
  const statusDistribution = useSelector(selectProjectStatusDistribution);
  const deliveryItems = useSelector(selectProjectDeliveryOverview);
  const totalUsers = useSelector(selectTotalUsers);

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchUsers());
  }, [dispatch]);

  /* =========================
     Portfolio Snapshot Stats
  ========================= */

  const stats = useMemo(
    () => [
      {
        label: "Active Projects",
        value: projectStats.activeProjects,
        hint: `${projectStats.atRisk} at risk · ${projectStats.paused} paused`,
      },
      {
        label: "Total Projects",
        value: projectStats.totalProjects,
        hint: "All created projects",
      },
      {
        label: "Total Employees",
        value: totalUsers,
        hint: "Across all projects",
      },
    ],
    [projectStats, totalUsers],
  );

  /* =========================
     Project Status Summary
  ========================= */

  const summary = useMemo(() => {
    const total = projects.length || 1;

    return statusDistribution.map((s) => ({
      key: s.name.toLowerCase().replace(/\s/g, "_"),
      title: s.name,
      subtitle: `${s.value} projects`,
      percent: Math.round((s.value / total) * 100),
    }));
  }, [statusDistribution, projects]);

  /* =========================
     Filters
  ========================= */

  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [open, setOpen] = useState(false);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();

    return projects.filter((p) => {
      const matchesQuery =
        !q ||
        p.name?.toLowerCase().includes(q) ||
        p.assignedTo?.name?.toLowerCase().includes(q);

      const matchesStatus = status === "all" ? true : p.status === status;

      return matchesQuery && matchesStatus;
    });
  }, [projects, query, status]);

  const handleAddProject = (data) => {
    dispatch(createProject(data));
  };

  const loading = useSelector((state) => state.projects.loading);

  if (loading) return <PageSkeleton />;

  return (
    <>
      {/* <ProjectsTopbar
        status={status}
        setStatus={setStatus}
        query={query}
        setQuery={setQuery}
        
      /> */}

      <div className="min-h-screen bg-gray-50 mt-0">
        <div className="w-full max-w-350 mx-auto px-3 sm:px-4 md:px-6 pt-4 sm:pt-6 pb-6">
          <div className="flex flex-col lg:grid lg:grid-cols-3 gap-4 sm:gap-6">
            {/* LEFT */}

            <div className="lg:col-span-2 space-y-4 sm:space-y-6">
              <PortfolioSnapshot stats={stats} />

              <ProjectsTable rows={filteredProjects} onNewProject={() => setOpen(true)} />
            </div>

            {/* RIGHT */}

            <div className="space-y-4 sm:space-y-6">
              <ProjectsWaitingApproval />

              <ProjectStatusSummary summary={summary} />

              <DeliveryOverview items={deliveryItems} />
            </div>
          </div>
        </div>
      </div>

      <AddProjectModal
        open={open}
        onClose={() => setOpen(false)}
        onAdd={handleAddProject}
      />
    </>
  );
}
