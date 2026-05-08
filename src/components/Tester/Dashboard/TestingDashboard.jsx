"use client";

import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTestingDashboard } from "@/store/slices/testingSlice";

const StatBox = ({ label, value }) => {
  const pct = Math.min(100, Number(value || 0) * 10);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-teal-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-5">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-teal-400 via-cyan-300 to-emerald-400" />

      <div className="relative">
        <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-teal-600 sm:text-[11px]">
          {label}
        </p>

        <p className="mt-2 text-2xl font-bold text-slate-800 sm:text-3xl">
          {value}
        </p>

        <div className="mt-4 h-2 overflow-hidden rounded-full bg-teal-50">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal-500 via-cyan-500 to-emerald-400 transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <p className="text-[10px] text-slate-500 sm:text-[11px]">
            {pct >= 70 ? "High" : pct >= 40 ? "Medium" : "Low"} signal
          </p>
          <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold text-slate-600">
            {pct}%
          </span>
        </div>
      </div>
    </div>
  );
};

const getStatusBadge = (project) => {
  const progress = Number(project?.progress || 0);

  if (progress === 100) {
    return "bg-emerald-50 text-emerald-700 border border-emerald-200";
  }

  if (progress === 0) {
    return "bg-amber-50 text-amber-700 border border-amber-200";
  }

  return "bg-sky-50 text-sky-700 border border-sky-200";
};

const getStatusText = (project) => {
  const progress = Number(project?.progress || 0);

  if (progress === 100) return "Testing Completed";
  if (progress === 0) return "Pending Testing";
  return "Under Testing";
};

const formatDate = (date) => {
  if (!date) return "No Deadline";
  return new Date(date).toLocaleDateString();
};

const DonutChart = ({ completed, pending, progress, total }) => {
  const safeTotal = total || 1;

  const completedDeg = (completed / safeTotal) * 360;
  const pendingDeg = (pending / safeTotal) * 360;
  const progressDeg = (progress / safeTotal) * 360;

  const completedPct = Math.round((completed / safeTotal) * 100);
  const pendingPct = Math.round((pending / safeTotal) * 100);
  const progressPct = Math.round((progress / safeTotal) * 100);

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex justify-center">
        <div className="relative flex items-center justify-center">
          <div
            className="h-40 w-40 rounded-full border-4 border-white shadow-md sm:h-48 sm:w-48 md:h-56 md:w-56"
            style={{
              background: `conic-gradient(
                #10b981 0deg ${completedDeg}deg,
                #f59e0b ${completedDeg}deg ${completedDeg + pendingDeg}deg,
                #0ea5e9 ${completedDeg + pendingDeg}deg ${completedDeg + pendingDeg + progressDeg
                }deg,
                #e5e7eb ${completedDeg + pendingDeg + progressDeg}deg 360deg
              )`,
            }}
          />
          <div className="absolute flex h-24 w-24 flex-col items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm sm:h-28 sm:w-28 md:h-32 md:w-32">
            <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 sm:text-[11px]">
              Total
            </p>
            <p className="text-xl font-bold text-slate-800 sm:text-2xl md:text-3xl">
              {total}
            </p>
            <p className="text-[10px] text-slate-400 sm:text-[11px]">
              Projects
            </p>
          </div>
        </div>
      </div>

      <div className="w-full space-y-3 lg:max-w-xl">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="h-3 w-3 shrink-0 rounded-full bg-emerald-500" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-700">
                  Testing Completed
                </p>
                <p className="text-xs text-slate-500">Successfully finished</p>
              </div>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-base font-bold text-emerald-700 sm:text-lg">
                {completed}
              </p>
              <p className="text-[11px] text-emerald-600">{completedPct}%</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="h-3 w-3 shrink-0 rounded-full bg-amber-400" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-700">
                  Pending Testing
                </p>
                <p className="text-xs text-slate-500">Coming from dev side</p>
              </div>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-base font-bold text-amber-700 sm:text-lg">
                {pending}
              </p>
              <p className="text-[11px] text-amber-600">{pendingPct}%</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-sky-200 bg-sky-50/60 px-4 py-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="h-3 w-3 shrink-0 rounded-full bg-sky-500" />
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-700">
                  Under Testing
                </p>
                <p className="text-xs text-slate-500">
                  Currently under testing
                </p>
              </div>
            </div>
            <div className="shrink-0 text-right">
              <p className="text-base font-bold text-sky-700 sm:text-lg">
                {progress}
              </p>
              <p className="text-[11px] text-sky-600">{progressPct}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectMobileCard = ({ project }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-slate-800">
            {project.name || "Untitled Project"}
          </p>
          <p className="mt-1 text-xs text-slate-400">Project record</p>
        </div>

        <span
          className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-bold ${getStatusBadge(
            project
          )}`}
        >
          {getStatusText(project)}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-slate-50 px-3 py-2">
          <p className="text-[10px] uppercase tracking-[0.12em] text-slate-500">
            Assigned To
          </p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            {project.managerName ||
              project.manager ||
              project.assignedTo?.fullName ||
              project.assignedTo?.name ||
              project.assignedTo?.email ||
              "Not Assigned"}
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 px-3 py-2">
          <p className="text-[10px] uppercase tracking-[0.12em] text-slate-500">
            Progress
          </p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            {project.progress || 0}%
          </p>
        </div>

        <div className="col-span-2 rounded-xl bg-slate-50 px-3 py-2">
          <p className="text-[10px] uppercase tracking-[0.12em] text-slate-500">
            Deadline
          </p>
          <p className="mt-1 text-sm font-medium text-slate-700">
            {formatDate(project.deadline)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default function TestingDashboard() {
  const dispatch = useDispatch();
  const { dashboard, loading, error } = useSelector((state) => state.testing);

  useEffect(() => {
    dispatch(fetchTestingDashboard());
  }, [dispatch]);

  const stats = useMemo(() => {
    const projects = dashboard?.projects || [];

    return {
      totalProjects: Number(dashboard?.totalProjects || 0),
      testingCompleted: Number(dashboard?.testingCompleted || 0),
      pendingTesting: Number(dashboard?.pendingTesting || 0),
      inProgress: Number(dashboard?.inProgress || 0),
      projects,
    };
  }, [dashboard]);

  return (
    <div className="min-h-[calc(100vh-64px)] bg-slate-50/40">
      <div className="mx-auto w-full max-w-[1400px] space-y-5 px-3 pb-8 pt-3 sm:space-y-6 sm:px-4 sm:pt-5 md:px-6">
        <div className="rounded-2xl border border-teal-100 bg-white p-4 shadow-sm sm:p-5 md:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="min-w-0">
              <h1 className="text-xl font-bold tracking-tight text-slate-800 sm:text-2xl md:text-3xl">
                Testing Dashboard
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                Testing manager project overview and tracking
              </p>
            </div>

            <span className="inline-flex h-fit w-fit rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-xs font-semibold text-teal-700">
              {loading?.dashboard ? "Updating..." : "Updated just now"}
            </span>
          </div>
        </div>

        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatBox label="Total Projects" value={stats.totalProjects} />
          <StatBox label="Testing Completed" value={stats.testingCompleted} />
          <StatBox label="Pending Testing" value={stats.pendingTesting} />
          <StatBox label="Under Testing" value={stats.inProgress} />
        </div>

        <div className="rounded-2xl border border-teal-100 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-2 border-b border-slate-100 pb-4">
            <p className="text-base font-bold text-slate-800 sm:text-lg">
              Testing Status Overview
            </p>
            <p className="text-sm text-slate-500">
              Donut graph view of project testing status
            </p>
          </div>

          <div className="mt-6">
            <DonutChart
              completed={stats.testingCompleted}
              pending={stats.pendingTesting}
              progress={stats.inProgress}
              total={stats.totalProjects}
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-teal-100 bg-white shadow-sm">
          <div className="border-b border-slate-100 px-4 py-4 sm:px-6">
            <p className="text-base font-bold text-slate-800 sm:text-lg">
              Projects Table
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Testing manager project records
            </p>
          </div>

          {loading?.dashboard ? (
            <div className="px-4 py-10 text-center text-sm text-slate-500 sm:px-6">
              Loading dashboard...
            </div>
          ) : stats.projects.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-slate-500 sm:px-6">
              No testing projects found.
            </div>
          ) : (
            <>
              <div className="space-y-3 p-3 sm:hidden">
                {stats.projects.map((project, idx) => (
                  <ProjectMobileCard
                    key={project._id || idx}
                    project={project}
                  />
                ))}
              </div>

              <div className="hidden overflow-x-auto sm:block">
                <table className="min-w-full text-sm">
                  <thead>
                    <tr className="bg-teal-50/70 text-left">
                      <th className="px-4 py-4 text-xs font-bold uppercase tracking-[0.12em] text-teal-700 sm:px-6">
                        Project
                      </th>
                      <th className="px-4 py-4 text-xs font-bold uppercase tracking-[0.12em] text-teal-700 sm:px-6">
                        Assigned To
                      </th>
                      <th className="px-4 py-4 text-xs font-bold uppercase tracking-[0.12em] text-teal-700 sm:px-6">
                        Status
                      </th>
                      <th className="px-4 py-4 text-xs font-bold uppercase tracking-[0.12em] text-teal-700 sm:px-6">
                        Progress
                      </th>
                      <th className="px-4 py-4 text-xs font-bold uppercase tracking-[0.12em] text-teal-700 sm:px-6">
                        Deadline
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {stats.projects.map((project, idx) => (
                      <tr
                        key={project._id || idx}
                        className="border-t border-slate-100 transition hover:bg-slate-50/60"
                      >
                        <td className="px-4 py-4 sm:px-6">
                          <div>
                            <p className="font-semibold text-slate-800">
                              {project.name || "Untitled Project"}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              Project record
                            </p>
                          </div>
                        </td>

                        <td className="px-4 py-4 text-slate-600 sm:px-6">
                          {project.managerName ||
                            project.manager ||
                            project.assignedTo?.fullName ||
                            project.assignedTo?.name ||
                            project.assignedTo?.email ||
                            "Not Assigned"}
                        </td>

                        <td className="px-4 py-4 sm:px-6">
                          <span
                            className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${getStatusBadge(
                              project
                            )}`}
                          >
                            {getStatusText(project)}
                          </span>
                        </td>

                        <td className="px-4 py-4 text-slate-600 sm:px-6">
                          <div className="min-w-[110px]">
                            <div className="flex items-center justify-between gap-2">
                              <span>{project.progress || 0}%</span>
                            </div>
                            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-500"
                                style={{
                                  width: `${Math.min(
                                    100,
                                    Number(project.progress || 0)
                                  )}%`,
                                }}
                              />
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4 text-slate-600 sm:px-6">
                          {formatDate(project.deadline)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}