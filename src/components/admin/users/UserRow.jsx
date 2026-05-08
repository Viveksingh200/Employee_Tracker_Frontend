import { Pencil, Eye, Trash2 } from "lucide-react";

const roleColors = {
  IT_ADMIN: "bg-blue-100 text-blue-700",
  PROJECT_MANAGER: "bg-green-100 text-green-700",
  DEVELOPER: "bg-yellow-100 text-yellow-700",
  TESTER: "bg-purple-100 text-purple-700",
};

export default function UserRow({ user, deleteUser, toggleStatus, onEdit }) {
  return (
    <tr className="hover:bg-slate-50 transition">
      {/* USER */}
      <td className="px-6 py-4 flex items-center gap-3">
        <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-semibold">
          {user.name.charAt(0)}
        </div>

        <div>
          <p className="font-medium">{user.name}</p>
          <p className="text-xs text-slate-500">{user.email}</p>
        </div>
      </td>

      {/* PASSWORD DOTS */}
      <td className="px-6 py-4 text-center tracking-widest text-gray-400">
        ••••••••
      </td>

      {/* ROLE */}
      <td className="px-6 py-4 text-center">
        <span
          className={`px-3 py-1 text-xs rounded-full ${roleColors[user.role]}`}
        >
          {user.role}
        </span>
      </td>

      {/* STATUS */}
      <td className="px-6 py-4 text-center">
        <span
          className={`flex items-center justify-center px-3 py-1 rounded-lg text-xs border ${
            user.isActive
              ? "border-green-200 text-green-700 bg-green-50"
              : "border-red-200 text-red-600 bg-red-50"
          }`}
        >
          {user.isActive ? "ACTIVE" : "INACTIVE"}
        </span>
      </td>

      {/* ACTIONS */}
      <td className="px-6 py-4">
        <div className="flex justify-center gap-3">
          {/* ✅ EDIT */}
          <button
            onClick={() => onEdit(user)}
            className="p-2 border rounded-lg text-gray-500 hover:bg-gray-50"
          >
            <Pencil size={16} />
          </button>

          {/* ✅ TOGGLE STATUS (FIXED) */}
          <button
            onClick={() => toggleStatus(user)}
            className={`flex items-center gap-1 px-3 py-1 rounded-lg text-xs border ${
              user.isActive
                ? "border-green-200 text-green-700 bg-green-50"
                : "border-red-200 text-red-600 bg-red-50"
            }`}
          >
            <Eye size={14} />
            {user.isActive ? "Active" : "Inactive"}
          </button>

          {/* DELETE */}
          <button onClick={() => deleteUser(user._id)} className="text-red-500">
            <Trash2 size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
}
