"use client";
import { useMemo } from "react";
import { useSelector } from "react-redux";
import { Briefcase, Layers, Target, Users } from "lucide-react";

export default function StatsSection() {
  const projectsData = useSelector((state) => state.projects?.items);
  const modulesData = useSelector((state) => state.modules?.items);
  const usersData = useSelector((state) => state.users?.users);
  const { user } = useSelector((state) => state.auth);

  const filteredStats = useMemo(() => {
    const allProjects = Array.isArray(projectsData) ? projectsData : [];
    const allModules = Array.isArray(modulesData) ? modulesData : [];
    const allUsers = Array.isArray(usersData) ? usersData : [];

    if (!user) return { projects: [], modules: [], employees: 0, completion: 0 };

    const currentUserId = user._id || user.id || user.uid;
    const currentUserName = user.name || user.userName || user.username;

    // 1. Filter projects assigned to this manager (Ultra-Robust match)
    const managerProjects = allProjects.filter((p) => {
      const pm = p.projectManager || p.assignedTo || p.manager;
      const pmId = (pm?._id || pm?.id || pm)?.toString();
      const pmName = (pm?.name || pm?.userName || pm?.username || pm?.fullName)?.toLowerCase();
      
      const isMeId = pmId === currentUserId?.toString();
      const isMeName = pmName === currentUserName?.toLowerCase();
      
      return isMeId || isMeName;
    });

    const managerProjectIds = managerProjects.map(p => p._id?.toString());

    // 2. Filter modules for these projects
    const managerModules = allModules.filter(m => {
      const pid = (m.projectId?._id || m.projectId || m.project?._id || m.project)?.toString();
      return managerProjectIds.includes(pid);
    });

    // 3. Filter employees (developers) assigned to these projects
    const teamEmployees = allUsers.filter(u => 
      u.role === "DEVELOPER" && 
      (u.assignedProjects?.some(id => managerProjectIds.includes(id?.toString())) || 
       u.projects?.some(id => managerProjectIds.includes(id?.toString())))
    );

    const approvedCount = managerModules.filter(m => m.status === "APPROVED" || m.status === "COMPLETED").length;
    const completionRate = managerModules.length === 0 ? 0 : Math.round((approvedCount / managerModules.length) * 100);

    return {
      projects: managerProjects,
      modules: managerModules,
      employees: teamEmployees.length,
      completion: completionRate
    };
  }, [projectsData, modulesData, usersData, user]);

  const stats = [
    {
      title: "Total Projects",
      value: filteredStats.projects.length,
      subtitle: "Active",
      icon: Briefcase,
      color: "bg-blue-500",
      bgColor: "bg-blue-50",
      textColor: "text-blue-600"
    },
    {
      title: "Team Modules",
      value: filteredStats.modules.length,
      subtitle: "Management",
      icon: Layers,
      color: "bg-green-500",
      bgColor: "bg-green-50",
      textColor: "text-green-600"
    },
    {
      title: "Avg. Completion",
      value: `${filteredStats.completion}%`,
      subtitle: "Overall Rate",
      icon: Target,
      color: "bg-purple-500",
      bgColor: "bg-purple-50",
      textColor: "text-purple-600"
    },
    {
      title: "Team Size",
      value: filteredStats.employees,
      subtitle: "Assigned Devs",
      icon: Users,
      color: "bg-orange-500",
      bgColor: "bg-orange-50",
      textColor: "text-orange-600"
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div 
            key={index}
            className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gray-200"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.bgColor} p-3 rounded-xl`}>
                <Icon className={`w-6 h-6 ${stat.textColor}`} />
              </div>
              <div className={`text-xs font-medium ${stat.textColor} bg-opacity-10 ${stat.bgColor} px-2 py-1 rounded-full`}>
                {stat.subtitle}
              </div>
            </div>
            <h3 className="text-gray-500 text-sm font-medium">{stat.title}</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
          </div>
        );
      })}
    </div>
  );
}
