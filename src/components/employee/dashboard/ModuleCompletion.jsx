// projectwise progress tracking

"use client";

export default function ModuleCompletion() {
  const projects = [
    {
      id: 1,
      name: "API Platform - V2 Migration",
      progress: 60,
    },
    {
      id: 2,
      name: "Billing Engine - Stripe Integration",
      progress: 35,
    },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-lg font-semibold">
            Module Completion by Project
          </h2>
          <p className="text-sm text-gray-500">
            Tracking done vs in-progress status
          </p>
        </div>

        <button className="text-sm border px-3 py-1 rounded-md hover:bg-gray-50">
          View Details
        </button>
      </div>

      <div className="space-y-6">
        {projects.map((project) => (
          <div key={project.id}>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium">{project.name}</span>
              <span>{project.progress}%</span>
            </div>

            <div className="w-full bg-gray-200 h-2 rounded-full">
              <div
                className="bg-teal-500 h-2 rounded-full transition-all duration-500"
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}