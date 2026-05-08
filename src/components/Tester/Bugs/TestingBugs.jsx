"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Plus } from "lucide-react";

import {
  fetchTestingBugs,
  fetchTestingProjects,
  createTestingBug,
  updateTestingBugStatus,
} from "@/store/slices/testingSlice";

const dummyBugs = [
  {
    _id: "BUG-101",
    title: "Login crash",
    projectName: "CRM App",
    phase: "backend",
    status: "OPEN",
    description: "Login API crashing on invalid token",
    createdAfterPhaseComplete: false,
  },
  {
    _id: "BUG-102",
    title: "Slow page load",
    projectName: "Traky App",
    phase: "seo",
    status: "ASSIGNED_TO_PM",
    description: "Landing page performance is very slow",
    createdAfterPhaseComplete: false,
  },
];

const Input = (props) => (
  <input
    {...props}
    className="w-full rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
  />
);

const Textarea = (props) => (
  <textarea
    {...props}
    className="w-full rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
  />
);

function parseCSV(text) {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (!lines.length) return [];

  const splitLine = (line) => {
    const out = [];
    let cur = "";
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const ch = line[i];

      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
        continue;
      }

      if (ch === '"') {
        inQuotes = !inQuotes;
        continue;
      }

      if (ch === "," && !inQuotes) {
        out.push(cur.trim());
        cur = "";
        continue;
      }

      cur += ch;
    }

    out.push(cur.trim());
    return out;
  };

  const header = splitLine(lines[0]).map((h) => h.toLowerCase());

  const idx = (keys) => header.findIndex((h) => keys.includes(h));
  const projectI = idx(["project", "projectname", "project_name"]);
  const testingProjectIdI = idx(["testingprojectid", "testing_project_id", "tp_id"]);
  const phaseI = idx(["phase", "testingphase", "testing_phase"]);
  const titleI = idx(["title", "bug", "bugtitle", "bug_title"]);
  const descI = idx(["description", "desc", "bugdescription", "bug_description"]);

  const rows = [];

  for (let r = 1; r < lines.length; r++) {
    const cols = splitLine(lines[r]);

    const project = projectI !== -1 ? cols[projectI] : "";
    const testingProjectId = testingProjectIdI !== -1 ? cols[testingProjectIdI] : "";
    const phase = phaseI !== -1 ? cols[phaseI] : "frontend";
    const title = titleI !== -1 ? cols[titleI] : "";
    const description = descI !== -1 ? cols[descI] : "";

    if (!project && !testingProjectId && !title && !description) continue;

    rows.push({
      project: project || "",
      testingProjectId: testingProjectId || "",
      phase: (phase || "frontend").toLowerCase(),
      title: title || "Untitled",
      description: description || "",
    });
  }

  return rows;
}

const phaseBadgeClass = (phase) => {
  const value = String(phase || "").toLowerCase();

  if (value === "backend") {
    return "bg-blue-100 text-blue-700 border border-blue-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]";
  }
  if (value === "seo") {
    return "bg-emerald-100 text-emerald-700 border border-emerald-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]";
  }
  if (value === "frontend") {
    return "bg-violet-100 text-violet-700 border border-violet-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]";
  }
  if (value === "cyber") {
    return "bg-rose-100 text-rose-700 border border-rose-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]";
  }

  return "bg-slate-100 text-slate-700 border border-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]";
};

const statusBadgeClass = (status) => {
  const value = String(status || "").toUpperCase();

  if (value === "OPEN") {
    return "bg-red-100 text-red-700 border border-red-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]";
  }
  if (value === "ASSIGNED_TO_PM") {
    return "bg-amber-100 text-amber-700 border border-amber-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]";
  }
  if (value === "RESOLVED") {
    return "bg-emerald-100 text-emerald-700 border border-emerald-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]";
  }
  if (value === "RETEST_REQUESTED") {
    return "bg-sky-100 text-sky-700 border border-sky-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]";
  }

  return "bg-slate-100 text-slate-700 border border-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]";
};

export default function TestingBugs() {
  const dispatch = useDispatch();
  const { bugs, projects, loading } = useSelector((s) => s.testing);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [form, setForm] = useState({
    testingProjectId: "",
    phase: "backend",
    title: "",
    description: "",
  });

  const fileRef = useRef(null);

  useEffect(() => {
    dispatch(fetchTestingBugs());
    dispatch(fetchTestingProjects());
  }, [dispatch]);

  const finalBugs = bugs && bugs.length > 0 ? bugs : dummyBugs;

  const projectIdByName = useMemo(() => {
    const map = new Map();
    (projects || []).forEach((p) => {
      if (!p?.name) return;
      map.set(String(p.name).trim().toLowerCase(), p._id);
    });
    return map;
  }, [projects]);

  const submitCreateBug = () => {
    if (!form.testingProjectId || !form.title || !form.description) return;

    dispatch(createTestingBug(form));

    setForm({
      testingProjectId: "",
      phase: "backend",
      title: "",
      description: "",
    });

    setShowCreateForm(false);
  };

  const onPickFile = async (file) => {
    if (!file) return;

    const name = file.name.toLowerCase();
    if (!name.endsWith(".csv")) {
      alert("Please upload CSV file.");
      return;
    }

    const text = await file.text();
    const imported = parseCSV(text);
    if (!imported.length) return;

    let created = 0;
    let skipped = 0;

    for (const row of imported) {
      let tpId = row.testingProjectId?.trim();

      if (!tpId && row.project) {
        tpId = projectIdByName.get(String(row.project).trim().toLowerCase()) || "";
      }

      if (!tpId || !row.title || !row.description) {
        skipped++;
        continue;
      }

      await dispatch(
        createTestingBug({
          testingProjectId: tpId,
          phase: row.phase || "frontend",
          title: row.title,
          description: row.description,
        })
      );

      created++;
    }

    alert(`CSV Import Done\nCreated: ${created}\nSkipped: ${skipped}`);
  };

  const handleMessageToPM = (bug) => {
    dispatch(
      updateTestingBugStatus({
        bugId: bug._id,
        status: "ASSIGNED_TO_PM",
      })
    );
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.06),_transparent_26%),linear-gradient(to_bottom,_#f8fafc,_#ffffff)]">
      <div className="mx-auto w-full max-w-[1100px] px-4 py-6 sm:px-6">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-800">
              Bugs
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Track issues and send them back to the PM.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <input
              ref={fileRef}
              type="file"
              accept=".csv"
              className="hidden"
              onChange={(e) => onPickFile(e.target.files?.[0])}
            />

            <button
              type="button"
              onClick={() => setShowCreateForm((s) => !s)}
              className="inline-flex items-center gap-2 rounded-xl border border-teal-200 bg-gradient-to-b from-teal-50 to-white px-4 py-2 text-xs font-semibold text-teal-700 shadow-[0_4px_14px_rgba(20,184,166,0.10)] transition hover:-translate-y-0.5 hover:bg-teal-100"
            >
              <Plus size={15} />
              Create Bug
            </button>
          </div>
        </div>

        {/* Create Form */}
        {showCreateForm && (
          <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-[0_12px_32px_rgba(15,23,42,0.06)] backdrop-blur sm:p-5">
            <div className="grid gap-3 md:grid-cols-2">
              <select
                className="w-full rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                value={form.testingProjectId}
                onChange={(e) =>
                  setForm((s) => ({ ...s, testingProjectId: e.target.value }))
                }
              >
                <option value="">Select Project</option>
                {(projects || []).map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.name}
                  </option>
                ))}
              </select>

              <select
                className="w-full rounded-xl border border-slate-200/80 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                value={form.phase}
                onChange={(e) => setForm((s) => ({ ...s, phase: e.target.value }))}
              >
                <option value="frontend">Frontend</option>
                <option value="backend">Backend</option>
                <option value="cyber">Cybersecurity</option>
                <option value="seo">SEO</option>
              </select>
            </div>

            <div className="mt-3 space-y-3">
              <Input
                placeholder="Bug title"
                value={form.title}
                onChange={(e) => setForm((s) => ({ ...s, title: e.target.value }))}
              />

              <Textarea
                rows={4}
                placeholder="Bug description"
                value={form.description}
                onChange={(e) =>
                  setForm((s) => ({ ...s, description: e.target.value }))
                }
              />
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                onClick={submitCreateBug}
                disabled={loading?.bugAction}
                className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.22)] transition hover:bg-blue-700 disabled:opacity-60"
              >
                {loading?.bugAction ? "Creating..." : "Submit"}
              </button>

              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white/95 shadow-[0_16px_45px_rgba(15,23,42,0.06)] backdrop-blur">
          <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white px-5 py-4">
            <p className="text-sm font-semibold text-slate-700">Bug Records</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px]">
              <thead>
                <tr className="bg-slate-50/80">
                  <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Bug
                  </th>
                  <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Project
                  </th>
                  <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Phase
                  </th>
                  <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Status
                  </th>
                  <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {finalBugs.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-5 py-10 text-center text-sm text-slate-500"
                    >
                      No bugs found.
                    </td>
                  </tr>
                ) : (
                  finalBugs.map((bug, idx) => (
                    <tr
                      key={bug._id || idx}
                      className="border-t border-slate-100 transition hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-4">
                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {bug.title}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {bug._id}
                          </p>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {bug.projectName || "Unknown Project"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-lg px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${phaseBadgeClass(
                            bug.phase
                          )}`}
                        >
                          {String(bug.phase || "").toUpperCase()}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-lg px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${statusBadgeClass(
                            bug.status
                          )}`}
                        >
                          {String(bug.status || "").replaceAll("_", " ")}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() => handleMessageToPM(bug)}
                          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-[0_4px_12px_rgba(15,23,42,0.05)] transition hover:-translate-y-0.5 hover:bg-slate-50"
                        >
                          Message to PM
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}