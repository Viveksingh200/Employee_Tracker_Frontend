"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  ShieldCheck,
  Code2,
  Server,
  Gauge,
  Eye,
  Download,
  CalendarDays,
  X,
  FolderKanban,
} from "lucide-react";

import {
  fetchTestingProjects,
  completeTestingPhase,
} from "@/store/slices/testingSlice";

const dummyProjects = [
  {
    _id: "PRJ-1001",
    name: "E-Commerce Website",
    manager: "Rahul Sharma",
    deadline: "2026-03-20",
    progress: 75,
    frozen: false,
    phases: {
      frontend: { status: "completed" },
      backend: { status: "completed" },
      cyber: { status: "pending" },
      seo: { status: "completed" },
    },
  },
  {
    _id: "PRJ-1004",
    name: "Travel Booking App",
    manager: "Sneha Patel",
    deadline: "2026-03-30",
    progress: 100,
    frozen: false,
    phases: {
      frontend: { status: "completed" },
      backend: { status: "completed" },
      cyber: { status: "completed" },
      seo: { status: "completed" },
    },
  },
];

const Chip = ({ children, tone = "teal" }) => {
  const toneMap = {
    teal: "bg-teal-50 text-teal-700 border-teal-200",
    red: "bg-red-50 text-red-700 border-red-200",
    amber: "bg-amber-50 text-amber-700 border-amber-200",
    green: "bg-emerald-50 text-emerald-700 border-emerald-200",
    white: "bg-white text-teal-700 border-teal-200",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-1 text-[10px] font-semibold ${toneMap[tone]}`}
    >
      {children}
    </span>
  );
};

const phaseStatusMap = {
  completed: {
    text: "Completed",
    tone: "green",
    dot: "bg-emerald-500",
  },
  pending: {
    text: "Pending",
    tone: "amber",
    dot: "bg-amber-500",
  },
  bug_found: {
    text: "Bug Found",
    tone: "red",
    dot: "bg-red-500",
  },
  under_testing: {
    text: "Under Testing",
    tone: "teal",
    dot: "bg-teal-500",
  },
};

const getStatus = (project) => {
  if (project?.frozen) return { text: "Frozen", tone: "red" };
  if (project?.progress === 100) return { text: "Completed", tone: "green" };
  return { text: "UnderTesting", tone: "teal" };
};

const formatDate = (date) => {
  if (!date) return "-";
  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const downloadPhaseReport = (project, phaseKey, phaseLabel) => {
  const phaseStatus = project?.phases?.[phaseKey]?.status || "pending";

  const phaseReport = {
    projectId: project._id,
    projectName: project.name,
    manager: project.manager,
    deadline: project.deadline,
    progress: project.progress,
    overallStatus: getStatus(project).text,
    phase: phaseLabel,
    phaseKey,
    phaseStatus,
  };

  const blob = new Blob([JSON.stringify(phaseReport, null, 2)], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${project.name}-${phaseKey}-report.json`;
  a.click();
  URL.revokeObjectURL(url);
};

const PhaseRow = ({ icon: Icon, label, status }) => {
  const current = phaseStatusMap[status] || phaseStatusMap.pending;

  return (
    <div className="flex items-center justify-between py-1.5">
      <div className="flex min-w-0 items-center gap-2">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-teal-100 bg-teal-50 shadow-sm">
          <Icon size={14} className="text-teal-700" />
        </div>
        <p className="truncate text-[13px] font-medium text-slate-800">
          {label}
        </p>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <span className={`h-2 w-2 rounded-full ${current.dot}`} />
        <Chip tone={current.tone}>{current.text}</Chip>
      </div>
    </div>
  );
};

const ModalPhaseRow = ({ icon: Icon, label, status, onDownload }) => {
  const current = phaseStatusMap[status] || phaseStatusMap.pending;

  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-100 bg-white px-3 py-2.5">
      <div className="flex min-w-0 items-center gap-2.5">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-teal-100 bg-teal-50">
          <Icon size={14} className="text-teal-700" />
        </div>

        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-slate-800">
            {label}
          </p>
          <div className="mt-1 flex items-center gap-1.5">
            <span className={`h-2 w-2 rounded-full ${current.dot}`} />
            <Chip tone={current.tone}>{current.text}</Chip>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onDownload}
        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-teal-200 bg-teal-50 px-2.5 py-1.5 text-[10px] font-semibold text-teal-700 transition hover:bg-teal-100"
      >
        <Download size={11} />
        Download
      </button>
    </div>
  );
};

const ProjectCard = ({ project, onComplete, phaseLoading, onView }) => {
  const status = getStatus(project);

  return (
    <div className="overflow-hidden rounded-2xl border border-teal-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="h-1 bg-gradient-to-r from-teal-400 via-cyan-300 to-emerald-400" />

      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="truncate text-base font-bold text-slate-800 sm:text-lg">
              {project.name}
            </h2>
            <p className="mt-1 truncate text-[11px] text-slate-500">
              ID: {project._id} • Manager: {project.manager}
            </p>
          </div>

          <Chip tone={status.tone}>{status.text}</Chip>
        </div>

        <div className="mt-4 rounded-xl border border-teal-100 bg-teal-50/40 p-3">
          <div className="mb-2 flex justify-between text-[11px] text-slate-500">
            <span className="font-medium">Progress</span>
            <span className="font-bold text-teal-700">{project.progress}%</span>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full border border-teal-100 bg-white">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                project.frozen
                  ? "bg-red-500"
                  : "bg-gradient-to-r from-teal-500 via-cyan-500 to-emerald-400"
              }`}
              style={{ width: `${project.progress}%` }}
            />
          </div>

          <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-slate-600">
            <CalendarDays size={12} className="text-teal-700" />
            <span>Deadline: {formatDate(project.deadline)}</span>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 bg-white p-4 sm:p-5">
        <PhaseRow
          icon={Code2}
          label="Frontend Testing"
          status={project?.phases?.frontend?.status}
        />
        <PhaseRow
          icon={Server}
          label="Backend Testing"
          status={project?.phases?.backend?.status}
        />
        <PhaseRow
          icon={ShieldCheck}
          label="Cybersecurity Testing"
          status={project?.phases?.cyber?.status}
        />
        <PhaseRow
          icon={Gauge}
          label="SEO / Performance"
          status={project?.phases?.seo?.status}
        />

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onView}
            className="inline-flex items-center gap-1.5 rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 text-[11px] font-semibold text-teal-700 transition hover:bg-teal-100"
          >
            <Eye size={13} />
            View
          </button>

          <button
            onClick={() => onComplete(project._id, "frontend")}
            disabled={phaseLoading}
            className="rounded-lg bg-teal-600 px-3 py-1.5 text-[11px] font-semibold text-white transition hover:bg-teal-700 disabled:opacity-60"
          >
            Complete
          </button>
        </div>
      </div>
    </div>
  );
};

const ProjectViewModal = ({ project, onClose }) => {
  if (!project) return null;

  const status = getStatus(project);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-3 backdrop-blur-[1px]">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-teal-100 bg-white shadow-2xl">
        <div className="relative border-b border-slate-100 bg-gradient-to-r from-teal-50 via-white to-emerald-50 px-4 py-3.5">
          <div className="absolute right-3 top-3">
            <button
              onClick={onClose}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50"
            >
              <X size={14} />
            </button>
          </div>

          <div className="pr-10">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-teal-100 bg-white shadow-sm">
                <FolderKanban size={16} className="text-teal-700" />
              </div>
              <div className="min-w-0">
                <h3 className="truncate text-base font-bold text-slate-800">
                  {project.name}
                </h3>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  {project._id} • {project.manager}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3 bg-slate-50/60 p-4">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
              <p className="text-[10px] text-slate-500">Status</p>
              <div className="mt-1.5">
                <Chip tone={status.tone}>{status.text}</Chip>
              </div>
            </div>

            <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
              <p className="text-[10px] text-slate-500">Deadline</p>
              <p className="mt-1.5 text-[12px] font-semibold text-slate-800">
                {formatDate(project.deadline)}
              </p>
            </div>

            <div className="rounded-xl border border-slate-100 bg-white p-3 shadow-sm">
              <p className="text-[10px] text-slate-500">Progress</p>
              <p className="mt-1.5 text-[12px] font-semibold text-slate-800">
                {project.progress}%
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-teal-100 bg-teal-50/40 p-3.5">
            <p className="mb-3 text-[12px] font-semibold text-slate-800">
              Testing Phase Details
            </p>

            <div className="space-y-2">
              <ModalPhaseRow
                icon={Code2}
                label="Frontend Testing"
                status={project?.phases?.frontend?.status}
                onDownload={() =>
                  downloadPhaseReport(project, "frontend", "Frontend Testing")
                }
              />
              <ModalPhaseRow
                icon={Server}
                label="Backend Testing"
                status={project?.phases?.backend?.status}
                onDownload={() =>
                  downloadPhaseReport(project, "backend", "Backend Testing")
                }
              />
              <ModalPhaseRow
                icon={ShieldCheck}
                label="Cybersecurity Testing"
                status={project?.phases?.cyber?.status}
                onDownload={() =>
                  downloadPhaseReport(project, "cyber", "Cybersecurity Testing")
                }
              />
              <ModalPhaseRow
                icon={Gauge}
                label="SEO / Optimization"
                status={project?.phases?.seo?.status}
                onDownload={() =>
                  downloadPhaseReport(project, "seo", "SEO / Optimization")
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function TestingProjectsPage() {
  const dispatch = useDispatch();
  const { projects, loading } = useSelector((s) => s.testing);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    dispatch(fetchTestingProjects());
  }, [dispatch]);

  const finalProjects =
    projects && projects.length > 0 ? projects : dummyProjects;

  const onComplete = (id, phase) => {
    dispatch(completeTestingPhase({ id, phase }));
  };

  return (
    <div className="min-h-[calc(100vh-64px)]">
      <div className="mx-auto w-full max-w-[1400px] space-y-6 px-3 pb-8 pt-4 sm:px-4 sm:pt-6 md:px-6">
        <div className="rounded-3xl border border-teal-100 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-800 sm:text-3xl">
                Projects
              </h1>
              <p className="mt-2 text-sm text-slate-600">
                Testing projects dashboard with progress tracking, phase status,
                and quick actions.
              </p>
            </div>

            <span className="inline-flex h-fit rounded-full border border-teal-200 bg-teal-50 px-4 py-2 text-xs font-semibold text-teal-700">
              {loading?.projects
                ? "Loading..."
                : `${finalProjects.length} Projects`}
            </span>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {finalProjects.map((project) => (
            <ProjectCard
              key={project._id}
              project={project}
              onComplete={onComplete}
              phaseLoading={loading?.phaseAction}
              onView={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      <ProjectViewModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}