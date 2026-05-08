import ModuleRow from "./ModuleRow";
import { useMemo } from "react";
import { useSelector } from "react-redux";

export default function ModulesTable({ searchQuery = "" }) {
  const { items: modules = [], loading, error } = useSelector(
    (state) => state.modules
  );
  const { items: allProjects = [] } = useSelector((state) => state.projects);
  const { user } = useSelector((state) => state.auth);

  const filteredModules = useMemo(() => {
    if (!user) return [];

    const currentUserId = user._id || user.id || user.uid;
    const currentUserName = user.name || user.userName || user.username;

    // 1. Find projects assigned to this manager (Ultra-Robust match)
    const managerProjectIds = allProjects.filter((p) => {
      const pm = p.projectManager || p.assignedTo || p.manager;
      const pmId = (pm?._id || pm?.id || pm)?.toString();
      const pmName = (pm?.name || pm?.userName || pm?.username || pm?.fullName)?.toLowerCase();
      
      const isMeId = pmId === currentUserId?.toString();
      const isMeName = pmName === currentUserName?.toLowerCase();
      
      return isMeId || isMeName;
    }).map(p => p._id?.toString());

    // 2. Filter modules for these projects
    const scoped = modules.filter((m) => {
      const pid = (m.projectId?._id || m.projectId || m.project?._id || m.project)?.toString();
      return managerProjectIds.includes(pid);
    });

    const q = searchQuery.trim().toLowerCase();
    if (!q) return scoped;

    return scoped.filter((m) => {
      const name = (m.name || "").toLowerCase();
      const projectName = (
        (typeof m.project === "object" ? m.project?.name : "") ||
        m.projectName ||
        ""
      ).toLowerCase();
      const assignedTo = (
        (typeof m.assignedTo === "object" ? m.assignedTo?.name : "") || ""
      ).toLowerCase();
      return (
        name.includes(q) ||
        projectName.includes(q) ||
        assignedTo.includes(q)
      );
    });
  }, [modules, allProjects, user, searchQuery]);

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-md overflow-hidden p-6">
        Loading modules...
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-2xl shadow-md overflow-hidden p-6 text-red-600">
        {typeof error === "string" ? error : "Failed to load modules"}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">

      <div className="overflow-x-auto">

        <table className="min-w-full text-sm">

          <thead className="bg-gray-50 text-gray-600 uppercase text-xs tracking-wide">
            <tr>
              <th className="px-6 py-4 text-left">Module Name</th>
              <th className="px-6 py-4 text-left">Project</th>
              <th className="px-6 py-4 text-left">Status</th>
              <th className="px-6 py-4 text-left">Priority</th>
              <th className="px-6 py-4 text-left">Deadline</th>
              <th className="px-6 py-4 text-left">Team Lead</th>
              <th className="px-6 py-4 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredModules.length ? (
              filteredModules.map((m) => (
                <ModuleRow key={m._id || m.id} module={m} />
              ))
            ) : (
              <tr className="border-t">
                <td
                  className="px-6 py-10 text-center text-sm text-gray-500"
                  colSpan={7}
                >
                  No modules found
                </td>
              </tr>
            )}
          </tbody>

        </table>

      </div>

    </div>
  );
}