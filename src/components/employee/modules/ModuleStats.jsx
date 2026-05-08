"use client";

export default function ModuleStats() {
  const stats = [
    {
      title: "Total Modules",
      value: 24,
      color: "text-gray-800",
      bg: "bg-white",
    },
    {
      title: "In Progress",
      value: 12,
      color: "text-teal-600",
      bg: "bg-white",
    },
    {
      title: "Pending",
      value: 7,
      color: "text-yellow-500",
      bg: "bg-white",
    },
    {
      title: "Completed This Week",
      value: 5,
      color: "text-green-600",
      bg: "bg-white",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      {stats.map((item, index) => (
        <div
          key={index}
          className={`${item.bg} p-6 rounded-xl shadow-sm border`}
        >
          <h3 className="text-sm text-gray-500 mb-2">
            {item.title}
          </h3>
          <p className={`text-3xl font-semibold ${item.color}`}>
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
}