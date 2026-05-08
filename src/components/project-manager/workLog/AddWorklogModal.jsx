"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createWorklog } from "@/store/slices/worklogSlice";

export default function AddWorklogModal({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.worklogs);

  const [formData, setFormData] = useState({
    project: "",
    title: "",
    description: "",
    hours: "",
  });

  // Pull projects from store
  const { items: projects } = useSelector((state) => state.projects);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    const fd = new FormData();
    fd.append("project", formData.project); // Assuming the API accepts project name or use ID if available
    fd.append("title", formData.title);
    fd.append("description", formData.description);
    fd.append("hours", formData.hours);

    try {
      const resultAction = await dispatch(createWorklog(fd));
      if (createWorklog.fulfilled.match(resultAction)) {
        onClose();
      }
    } catch (err) {
      console.error("Failed to create worklog: ", err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">

      <div className="bg-white w-130 rounded-xl shadow-xl">

        {/* Header */}
        <div className="flex justify-between items-center border-b px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold">Add Worklog</h2>
            <p className="text-sm text-gray-500">
              Log your daily progress and hours
            </p>
          </div>

          <button onClick={onClose}>✕</button>
        </div>

        {/* Form */}
        <div className="p-6 space-y-4">

          <div>
            <label className="text-sm text-gray-600">Project</label>
            <select
              name="project"
              value={formData.project}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 mt-1 text-sm"
            >
              <option value="">Select a project</option>
              {projects?.map((project) => (
                <option key={project._id} value={project._id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-600">Worklog Title / Module</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Fixed authentication bug"
              className="w-full border rounded-lg px-3 py-2 mt-1 text-sm"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Description</label>
            <textarea
              rows="3"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Briefly describe what you worked on..."
              className="w-full border rounded-lg px-3 py-2 mt-1 text-sm"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Hours Spent</label>
            <div className="flex border rounded-lg mt-1 overflow-hidden">
              <input
                type="number"
                name="hours"
                value={formData.hours}
                onChange={handleChange}
                placeholder="0.0"
                className="flex-1 px-3 py-2 text-sm outline-none"
              />
              <span className="px-3 flex items-center bg-gray-50 border-l text-sm">
                hrs
              </span>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t px-6 py-4 bg-gray-50">

          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg text-sm"
            disabled={loading}
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            disabled={loading}
            className={`px-4 py-2 bg-cyan-600 text-white rounded-lg text-sm ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? "Saving..." : "Save Worklog"}
          </button>

        </div>

      </div>

    </div>
  );
}