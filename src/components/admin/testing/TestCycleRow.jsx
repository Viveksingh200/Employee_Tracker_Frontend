export default function TestCycleRow({ item }) {
  const statusStyles = {
    READY: "bg-purple-100 text-purple-700",
    TESTING: "bg-blue-100 text-blue-700",
    BLOCKED: "bg-red-100 text-red-600",
  };

  return (
    <div className="grid grid-cols-8 px-6 py-5 items-center border-t border-slate-100 text-sm hover:bg-slate-50 transition">

      {/* Module */}
      <div className="col-span-2">
        <p className="font-medium text-slate-800">
          {item.module}
        </p>
        <p className="text-xs text-slate-500 mt-1">
          {item.sub}
        </p>
      </div>

      {/* Project */}
      <div>{item.project}</div>

      {/* Owner */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-slate-200 rounded-full flex items-center justify-center text-xs">
          {item.owner.charAt(0)}
        </div>
        {item.owner}
      </div>

      {/* Coverage */}
      <div>
        <div className="flex items-center gap-3">
          <div className="w-28 h-2 bg-slate-200 rounded-full">
            <div
              className={`h-2 rounded-full ${
                item.coverage >= 80
                  ? "bg-emerald-500"
                  : item.coverage >= 60
                  ? "bg-amber-500"
                  : "bg-indigo-500"
              }`}
              style={{ width: `${item.coverage}%` }}
            />
          </div>
          <span className="text-xs font-medium">
            {item.coverage}%
          </span>
        </div>
      </div>

      {/* Status */}
      <div>
        <span
          className={`px-3 py-1 text-xs rounded-full font-medium ${statusStyles[item.status]}`}
        >
          {item.status === "READY"
            ? "Ready for Handover"
            : item.status === "TESTING"
            ? "In Testing"
            : "Blocked"}
        </span>
      </div>

      {/* Defects */}
      <div className="font-medium">
        {item.defects}
      </div>

      {/* Due */}
      <div>{item.due}</div>

    </div>
  );
}