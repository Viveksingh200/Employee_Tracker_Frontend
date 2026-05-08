"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import UsersTable from "./UsersTable";
import CreateUserForm from "./CreateUserForm";
import PageSkeleton from "@/components/ui/PageSkeleton";

import {
  createUser,
  deleteUser,
  fetchUsers,
  updateUserByAdmin,
} from "@/store/slices/userSlice";

export default function AdminUsersPage() {
  const dispatch = useDispatch();
  const { users, loading } = useSelector((state) => state.users);

  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleDelete = (id) => {
    dispatch(deleteUser(id));
  };

  const toggleStatus = (user) => {
    dispatch(
      updateUserByAdmin({
        id: user._id,
        data: { isActive: !user.isActive },
      })
    );
  };

  // ✅ CREATE USER
  const handleCreate = async (data) => {
    const res = await dispatch(createUser(data));

    if (res.meta.requestStatus === "fulfilled") {
      alert("✅ User created & email sent");
    } else {
      alert(res.payload || "Error creating user");
    }
  };

  // ✅ UPDATE USER
  const handleUpdate = async (id, data) => {
    const res = await dispatch(
      updateUserByAdmin({
        id,
        data,
      })
    );

    if (res.meta.requestStatus === "fulfilled") {
      alert("✅ User updated");
      setSelectedUser(null);
    } else {
      alert("Error updating user");
    }
  };

  if (loading && !users.length) return <PageSkeleton />;

  return (
    <div className="p-8 bg-slate-50 min-h-screen">

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="lg:col-span-2">
          <UsersTable
            users={users}
            deleteUser={handleDelete}
            toggleStatus={toggleStatus}
            onEdit={setSelectedUser}
          />
        </div>

        <CreateUserForm
          key={selectedUser?._id || "create"}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          selectedUser={selectedUser}
          clearSelection={() => setSelectedUser(null)}
          loading={loading} // ✅ pass loading
        />

      </div>
    </div>
  );
}