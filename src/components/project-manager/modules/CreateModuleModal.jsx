import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addModule } from "@/store/slices/moduleSlice";

export default function CreateModuleModal({ closeModal }) {
  const dispatch = useDispatch();
  const users = useSelector((s) => s.users?.users ?? []);
  const projects = useSelector((s) => s.projects?.items ?? []);
  const loading = useSelector((s) => s.modules?.loading);

  const { user } = useSelector((state) => state.auth);

  // Filter projects by manager (Ultra-Robust)
  const managerProjects = useMemo(() => {
    if (!user) return [];
    
    const currentUserId = user._id || user.id || user.uid;
    const currentUserName = user.name || user.userName || user.username;

    return projects.filter((p) => {
      const pm = p.projectManager || p.assignedTo || p.manager;
      const pmId = (pm?._id || pm?.id || pm)?.toString();
      const pmName = (pm?.name || pm?.userName || pm?.username || pm?.fullName)?.toLowerCase();
      
      const isMeId = pmId === currentUserId?.toString();
      const isMeName = pmName === currentUserName?.toLowerCase();
      
      return isMeId || isMeName;
    });
  }, [projects, user]);

  const developers = useMemo(
    () => users.filter((u) => u?.role === "DEVELOPER"),
    [users]
  );

  const [form, setForm] = useState({
    name: "",
    description: "",
    priority: "MEDIUM",
    project: "",
    assignedTo: "",
    startDate: "",
    deadline: "",
  });

  const onChange = (key) => (e) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleCreate = async () => {
    const payload = {
      name: form.name?.trim(),
      description: form.description?.trim(),
      priority: form.priority,
      project: form.project || undefined,
      assignedTo: form.assignedTo || undefined,
      startDate: form.startDate || undefined,
      deadline: form.deadline || undefined,
    };

    const res = await dispatch(addModule(payload));
    if (res?.meta?.requestStatus === "fulfilled") {
      closeModal?.();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl shadow-xl w-130 p-8">

        <h2 className="text-xl font-semibold mb-6">
          Create Module
        </h2>

        <div className="space-y-5">

          <select
            value={form.project}
            onChange={onChange("project")}
            className="w-full bg-gray-100 px-4 py-3 rounded-lg outline-none"
          >
            <option value="">Select Project</option>
            {managerProjects.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name} ({p.priority}) - {p.description ? p.description.substring(0, 20) + '...' : 'No description'}
              </option>
            ))}
          </select>

          <input
            placeholder="Module Name"
            value={form.name}
            onChange={onChange("name")}
            className="w-full bg-gray-100 px-4 py-3 rounded-lg outline-none"
          />

          <textarea
            placeholder="Description"
            value={form.description}
            onChange={onChange("description")}
            className="w-full bg-gray-100 px-4 py-3 rounded-lg outline-none"
          />

          <div className="grid grid-cols-2 gap-4">

            <select
              value={form.priority}
              onChange={onChange("priority")}
              className="bg-gray-100 px-4 py-3 rounded-lg outline-none"
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="CRITICAL">Critical</option>
            </select>

            <select
              value={form.assignedTo}
              onChange={onChange("assignedTo")}
              className="bg-gray-100 px-4 py-3 rounded-lg outline-none"
            >
              <option value="">Assigned To</option>
              {developers.map((u) => (
                <option key={u._id} value={u._id}>
                  {u.name}
                </option>
              ))}
            </select>

          </div>

          <div className="grid grid-cols-2 gap-4">

            <input
              type="date"
              value={form.startDate}
              onChange={onChange("startDate")}
              className="bg-gray-100 px-4 py-3 rounded-lg outline-none"
            />

            <input
              type="date"
              value={form.deadline}
              onChange={onChange("deadline")}
              className="bg-gray-100 px-4 py-3 rounded-lg outline-none"
            />

          </div>

        </div>

        <div className="flex justify-end gap-4 mt-8">

          <button
            onClick={closeModal}
            className="px-4 py-2 bg-gray-200 rounded-lg"
          >
            Cancel
          </button>

          <button
            disabled={loading || !form.name.trim() || !form.project}
            onClick={handleCreate}
            className="px-5 py-2 bg-cyan-600 text-white rounded-lg shadow-md disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Module"}
          </button>

        </div>

      </div>

    </div>
  );
}