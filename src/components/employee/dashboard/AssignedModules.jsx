// assigned modules 
// Name, due date, priority, progress bar

export default function AssignedModules() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <div className="flex justify-between mb-4">
        <h2 className="text-lg font-semibold">My Assigned Modules</h2>
        <button className="text-sm border px-3 py-1 rounded-md">
          View All
        </button>
      </div>

      <div>
        <p className="font-medium">API Platform - V2 Migration</p>
        <p className="text-sm text-gray-500">
          Due: Oct 24 • Priority: High
        </p>

        <div className="w-full bg-gray-200 h-2 rounded mt-3">
          <div className="bg-teal-500 h-2 rounded w-[60%]" />
        </div>

        <p className="text-right text-sm mt-1 text-gray-500">
          60% Complete
        </p>
      </div>
    </div>
  );
}