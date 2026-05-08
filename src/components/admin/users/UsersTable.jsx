import UserRow from "./UserRow";

export default function UsersTable({ users, deleteUser, toggleStatus, onEdit }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm">

      {/* Header */}
      <div className="flex justify-between items-center px-6 py-5 border-b border-gray-300">
        <div>
          <h2 className="font-semibold text-lg">User Directory</h2>
          <p className="text-sm text-gray-500">
            Manage access, role assignment, and account status
          </p>
        </div>

        <span className="px-3 py-1 text-xs bg-slate-100 rounded-full">
          Total {users.length} Users
        </span>
      </div>

      {/* Scrollable table */}
      <div className="max-h-105 overflow-y-auto">
        <table className="w-full text-sm">

          <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
            <tr>
              <th className="px-6 py-4 text-left">User</th>
              <th className="px-6 py-4 text-center">Password Status</th>
              <th className="px-6 py-4 text-center">Role</th>
              <th className="px-6 py-4 text-center">Status</th>
              <th className="px-6 py-4 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-300">
            {users.map((user) => (
              <UserRow
                key={user._id}
                user={user}
                deleteUser={deleteUser}
                toggleStatus={toggleStatus}
                onEdit={onEdit} // ✅ added
              />
            ))}
          </tbody>

        </table>
      </div>
    </div>
  );
}