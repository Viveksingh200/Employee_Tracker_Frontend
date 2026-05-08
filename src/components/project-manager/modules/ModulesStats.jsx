import { useMemo } from "react";
import { useSelector } from "react-redux";

export default function ModulesStats() {
  const { items: allProjects = [] } = useSelector((state) => state.projects);
  const { items: modules = [] } = useSelector((state) => state.modules);
  const { user } = useSelector((state) => state.auth);

  const stats = useMemo(() => {
    if (!user) return { total: 0, inProgress: 0, atRisk: 0, completed: 0 };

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

    const total = scoped.length;
    const inProgress = scoped.filter(
      (m) => m.status === "IN_PROGRESS" || m.status === "in-progress"
    ).length;
    const atRisk = scoped.filter(
      (m) =>
        m.status === "AT_RISK" ||
        m.status === "at-risk" ||
        m.status === "BLOCKED" ||
        m.status === "blocked"
    ).length;
    const completed = scoped.filter(
      (m) => m.status === "COMPLETED" || m.status === "completed" || m.status === "APPROVED"
    ).length;

    return { total, inProgress, atRisk, completed };
  }, [modules, allProjects, user]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
        <p className="text-sm text-gray-500">Total Modules</p>
        <h2 className="text-3xl font-semibold mt-2">{stats.total}</h2>
        <p className="text-green-600 text-sm mt-2">Active</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
        <p className="text-sm text-gray-500">In Progress</p>
        <h2 className="text-3xl font-semibold mt-2">{stats.inProgress}</h2>
        <p className="text-blue-500 text-sm mt-2">
          {stats.total ? Math.round((stats.inProgress / stats.total) * 100) : 0}
          % of total
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
        <p className="text-sm text-gray-500">At Risk</p>
        <h2 className="text-3xl font-semibold mt-2">{stats.atRisk}</h2>
        <p className="text-red-500 text-sm mt-2">Needs attention</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition">
        <p className="text-sm text-gray-500">Completed</p>
        <h2 className="text-3xl font-semibold mt-2">{stats.completed}</h2>
        <p className="text-green-600 text-sm mt-2">This quarter</p>
      </div>
    </div>
  );
}
