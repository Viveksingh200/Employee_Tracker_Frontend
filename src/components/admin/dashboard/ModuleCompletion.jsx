"use client";

import { useSelector } from "react-redux";
import { selectModulesGroupedByProject } from "@/store/slices/moduleSlice";

export default function ModuleCompletion() {

  const projects = useSelector(selectModulesGroupedByProject);

  return (
    <div className="bg-white rounded-3xl p-10 shadow-md border border-gray-100 mt-6">

      <div className="flex justify-between items-center mb-10">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Module Progress by Project
          </h3>
          <p className="text-sm text-gray-400">
            Visualizing development progress of all modules
          </p>
        </div>

        <span className="text-xs px-3 py-1 rounded-full bg-teal-50 text-teal-600 font-medium">
          Live
        </span>
      </div>

      <div className="space-y-8">

        {projects.map((project, index) => (

          <div
            key={index}
            className="border border-gray-100 rounded-2xl p-6 bg-gray-100/50 shadow-md"
          >

            {/* Project Header */}
            <div className="flex justify-between items-center mb-5">

              <h4 className="text-md font-semibold text-gray-800">
                Project Name: {project.projectName}
              </h4>

              <span className="text-xs px-2 py-1 rounded-full bg-green-200 text-gray-800">
                {project.modules.length} modules
              </span>

            </div>

            {/* Modules */}
            <div className="space-y-4">

              {project.modules.map((module, i) => (
                <ModuleBar
                  key={i}
                  title={module.name}
                  percent={module.progress}
                />
              ))}

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

function ModuleBar({ title, percent }) {

  const getColor = () => {
    if (percent >= 80) return "bg-emerald-500";
    if (percent >= 50) return "bg-teal-500";
    if (percent >= 30) return "bg-amber-400";
    return "bg-red-400";
  };

  return (
    <div>

      <div className="flex justify-between text-sm mb-1">
        <p className="font-medium text-gray-700">
          {title}
        </p>

        <p className="text-gray-500">
          {percent}%
        </p>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">

        <div
          className={`${getColor()} h-2.5 rounded-full transition-all duration-700`}
          style={{ width: `${percent}%` }}
        />

      </div>

    </div>
  );
}