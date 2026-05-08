"use client";

import { useForm } from "react-hook-form";
import { useEffect } from "react";

export default function CreateUserForm({
  onCreate,
  onUpdate,
  selectedUser,
  clearSelection,
  loading
}) {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "DEVELOPER",
    },
  });

  const isEditMode = !!selectedUser;

  // ✅ Prefill / Reset
  useEffect(() => {
    if (selectedUser) {
      reset({
        name: selectedUser.name || "",
        email: selectedUser.email || "",
        role: selectedUser.role || "DEVELOPER",
        password: "",
      });
    } else {
      reset({
        name: "",
        email: "",
        password: "",
        role: "DEVELOPER",
      });
    }
  }, [selectedUser, reset]);

  const onSubmit = (data) => {

    if (isEditMode) {
      const payload = {
        name: data.name,
        email: data.email,
        role: data.role,
      };

      // ✅ password optional
      if (data.password && data.password.trim() !== "") {
        payload.newPassword = data.password;
      }

      onUpdate(selectedUser._id, payload);
    } else {
      onCreate(data);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 h-fit">
      <div className="flex justify-between items-center mb-1">
        <h2 className="text-lg font-semibold">
          {isEditMode ? "Edit User" : "Add New User"}
        </h2>

        {isEditMode && (
          <button
            type="button"
            onClick={clearSelection}
            className="text-sm text-red-500 hover:underline"
          >
            Cancel
          </button>
        )}
      </div>

      <p className="text-sm text-slate-500 mb-6">
        {isEditMode
          ? "Update user details"
          : "Create credentials and assign role"}
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* NAME */}
        <div>
          <label className="text-sm font-medium">Full Name</label>
          <input
            {...register("name", { required: true })}
            placeholder="e.g. Emily Chen"
            className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>

        {/* EMAIL */}
        <div>
          <label className="text-sm font-medium">Email Address</label>
          <input
            {...register("email", { required: true })}
            placeholder="emily@company.com"
            className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>

        {/* PASSWORD */}
        <div>
          <label className="text-sm font-medium">
            {isEditMode ? "New Password (optional)" : "Temporary Password"}
          </label>
          <input
            type="password"
            {...register("password")}
            className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 transition"
          />
        </div>

        {/* ROLE */}
        <div>
          <label className="text-sm font-medium">System Role</label>
          <select
            {...register("role", { required: true })}
            className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          >
            <option value="DEVELOPER">DEVELOPER</option>
            <option value="PROJECT_MANAGER">PROJECT_MANAGER</option>
            <option value="IT_ADMIN">IT_ADMIN</option>
            <option value="TESTER">TESTER</option>
          </select>
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-teal-600 text-white py-2 rounded-lg text-sm font-medium"
        >
          {loading
            ? "Processing..."
            : isEditMode
            ? "Update User"
            : "Create Account"}
        </button>
      </form>
    </div>
  );
}