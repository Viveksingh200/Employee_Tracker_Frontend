import PriorityBadge from "./PriorityBadge";
import { useSelector } from "react-redux";

export default function ProjectRow({ project }) {
  const users = useSelector((state) => state.users?.users ?? []);

  // Calculate members and developers count
  const projectMembers = users.filter(user => 
    user.assignedProjects?.includes(project._id) || 
    user.projects?.includes(project._id)
  );
  
  const totalMembers = projectMembers.length;
  const developersCount = projectMembers.filter(member => member.role === 'DEVELOPER').length;

  return (
    <tr className="hover:bg-gray-50 transition border-b">

      <td className="px-6 py-4">
        <p className="font-medium text-gray-900">
          {project.name || "-"}
        </p>

        <p className="text-gray-500 text-xs mt-1">
          {project.description || "No description"}
        </p>
      </td>

      <td className="px-6 py-4 text-gray-600">
        {project.assignedTo?.name || "Not Assigned"}
      </td>

      <td className="px-6 py-4 text-gray-600">
        {project.startDate
          ? new Date(project.startDate).toLocaleDateString()
          : "-"}
      </td>

      <td className="px-6 py-4 text-gray-600">
        {project.deadline
          ? new Date(project.deadline).toLocaleDateString()
          : "-"}
      </td>

      <td className="px-6 py-4 text-gray-600">
        <div className="space-y-1">
          <span className="text-sm font-medium">{totalMembers} Members</span>
          <span className="text-xs text-gray-500 block">{developersCount} Developers</span>
        </div>
      </td>

      <td className="px-6 py-4">
        <PriorityBadge
          type={(project.priority || "normal").toLowerCase()}
        />
      </td>

      <td className="px-6 py-4">
        <button className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm">
          View Details
        </button>
      </td>

    </tr>
  );
}