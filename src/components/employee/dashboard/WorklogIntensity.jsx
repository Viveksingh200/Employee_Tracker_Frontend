// Bar charts for:
// last 7-14 days hours

// Bar charts for last 14 days hours

// Bar charts for last 14 days hours

export default function WorklogIntensity() {
  const worklogData = [
    { day: "Mon", value: 40 },
    { day: "Tue", value: 60 },
    { day: "Wed", value: 80 },
    { day: "Thu", value: 70 },
    { day: "Fri", value: 50 },
    { day: "Sat", value: 25 },
    { day: "Sun", value: 10 },
    { day: "Mon", value: 55 },
    { day: "Tue", value: 75 },
    { day: "Wed", value: 90, highlight: true },
    { day: "Thu", value: 65 },
    { day: "Fri", value: 60 },
    { day: "Sat", value: 35 },
    { day: "Sun", value: 8 },
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-lg font-semibold">My Worklog Intensity</h2>
          <p className="text-sm text-gray-500">
            Daily hours logged over last 14 days
          </p>
        </div>

        <button className="text-sm px-3 py-1 border rounded-md hover:bg-gray-50">
          Export Report
        </button>
      </div>

      {/* Chart Area */}
      <div className="flex items-end justify-between h-52">

        {worklogData.map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-end h-full"
          >
            {/* Bar */}
            <div
              className={`w-6 rounded-md transition-all duration-300 ${
                item.highlight
                  ? "bg-teal-500"
                  : "bg-gray-300"
              }`}
              style={{ height: `${item.value * 2}px` }}   // 🔥 Using px instead of %
            />

            {/* Label */}
            <span className="text-xs text-gray-500 mt-2">
              {item.day}
            </span>
          </div>
        ))}

      </div>
    </div>
  );
}