import React from "react";
import { useSelector } from "react-redux";

const ModuleHeader = ({ openModal }) => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="flex items-start justify-between">
      {/* Left Side */}
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">
          Project Modules
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          Track progress and deliverables across your projects
        </p>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        {/* Create Module Button */}

        <button
          onClick={openModal}
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow-md transition"
        >
          {" "}
          + New Module
        </button>

        {/* User Card */}
        <div className="bg-white px-5 py-2 rounded-full shadow-md">
          <p className="text-sm font-medium text-gray-900">
            {user?.name || "Project Manager"}
          </p>
          <p className="text-xs text-gray-500">Project Manager</p>
        </div>
      </div>
    </div>
  );
};

export default ModuleHeader;
