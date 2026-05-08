"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { X, Check } from "lucide-react";

export default function AddProjectModal({ open, onClose, onAdd }) {

  const users = useSelector((state) => state.users.users) || [];

  const [form, setForm] = useState({
    name: "",
    manager: "",
    description: "",
    startDate: "",
    status: "on_track",
    deadline: "",
    priority: "High",
    tag: "",
  });

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.manager.trim()) return;

    const newProject = {
      name: form.name,
      description: form.description,
      assignedTo: form.manager,
      startDate: form.startDate || null,
      deadline: form.deadline || null,
      priority: form.priority.toUpperCase(),
    };

    onAdd(newProject);
    onClose();

    setForm({
      name: "",
      manager: "",
      description: "",
      startDate: "",
      status: "on_track",
      deadline: "",
      priority: "High",
      tag: "",
    });
  };

  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-black/20" onClick={onClose} />

      <div className="relative h-full w-full overflow-y-auto">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 py-4">
          <div className="rounded-2xl bg-white border border-gray-100 shadow-sm">
            <div className="px-5 sm:px-6 py-3 flex items-start justify-between gap-4">
              <div>
                <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                  New Project
                </h1>

                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Create a project record for tracking delivery
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  <X size={16} />
                  Discard
                </button>

                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-teal-700"
                >
                  <Check size={16} />
                  Create Project
                </button>
              </div>
            </div>

            <div className="border-t border-gray-100" />

            <form onSubmit={handleSubmit} className="px-5 sm:px-6 py-5">
              <div className="mx-auto w-full max-w-2xl">
                <div className="rounded-2xl border border-gray-100 bg-white shadow-sm">
                  <div className="px-5 py-4 flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-sm sm:text-base font-semibold text-gray-900">
                        Project Details
                      </h2>

                      <p className="text-xs sm:text-sm text-gray-500 mt-1">
                        Capture only the essentials needed to start tracking.
                      </p>
                    </div>

                    <span className="shrink-0 inline-flex items-center rounded-full bg-teal-50 px-3 py-1 text-[11px] sm:text-xs font-semibold text-teal-700 border border-teal-100">
                      Required fields
                    </span>
                  </div>

                  <div className="px-5 pb-5 space-y-4">
                    <div>
                      <label className="text-xs sm:text-sm font-medium text-gray-700">
                        Project name <span className="text-red-500">*</span>
                      </label>

                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter project name"
                        className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-200"
                      />
                    </div>

                    <div>
                      <label className="text-xs sm:text-sm font-medium text-gray-700">
                        Manager name <span className="text-red-500">*</span>
                      </label>

                      <select
                        name="manager"
                        value={form.manager}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-200"
                      >
                        <option value="">Select project manager</option>

                        {users.map((user) => (
                          <option key={user._id} value={user._id}>
                            {user.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-xs sm:text-sm font-medium text-gray-700">
                        Project description
                      </label>

                      <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Short summary of scope, goals and key deliverables"
                        className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-200 resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs sm:text-sm font-medium text-gray-700">
                          Start date
                        </label>

                        <input
                          type="date"
                          name="startDate"
                          value={form.startDate}
                          onChange={handleChange}
                          className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-200"
                        />
                      </div>

                      <div>
                        <label className="text-xs sm:text-sm font-medium text-gray-700">
                          Deadline
                        </label>

                        <input
                          type="date"
                          name="deadline"
                          value={form.deadline}
                          onChange={handleChange}
                          className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-200"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs sm:text-sm font-medium text-gray-700">
                        Priority
                      </label>

                      <select
                        name="priority"
                        value={form.priority}
                        onChange={handleChange}
                        className="mt-2 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-teal-200"
                      >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                      </select>

                      <p className="text-xs text-gray-500 mt-2">
                        High · Medium · Low
                      </p>
                    </div>

                    <div className="pt-2 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex items-center rounded-full border border-gray-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-gray-700 hover:bg-gray-50"
                      >
                        Discard
                      </button>

                      <button
                        type="submit"
                        className="inline-flex items-center rounded-full bg-teal-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-teal-700"
                      >
                        Create Project
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>

          <button
            onClick={onClose}
            className="fixed top-4 right-4 sm:top-5 sm:right-5 z-[70] rounded-xl bg-white/90 border border-gray-200 p-2 hover:bg-white"
          >
            <X size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
