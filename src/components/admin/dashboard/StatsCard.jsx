export default function StatsCard({ 
  title, 
  value, 
  sub, 
  trend, 
  badge,
  color = "blue" // 👈 default
}) {

  const colorStyles = {
    blue: {
      border: "border-blue-500",
      bg: "bg-blue-50",
      value: "text-blue-600",
      badge: "bg-blue-100 text-blue-600"
    },
    purple: {
      border: "border-purple-500",
      bg: "bg-purple-50",
      value: "text-purple-600",
      badge: "bg-purple-100 text-purple-600"
    },
    green: {
      border: "border-emerald-500",
      bg: "bg-emerald-50",
      value: "text-emerald-600",
      badge: "bg-emerald-100 text-emerald-600"
    },
    orange: {
      border: "border-orange-500",
      bg: "bg-orange-50",
      value: "text-orange-600",
      badge: "bg-orange-100 text-orange-600"
    }
  };

  const theme = colorStyles[color];

  const trendColor =
    trend?.startsWith("-")
      ? "text-red-600 bg-red-50"
      : "text-green-600 bg-green-50";

  return (
    <div
      className={`rounded-2xl p-5 border-l-4 ${theme.border}
      bg-white shadow-sm hover:shadow-lg transition-all duration-300`}
    >
      {/* Top Row */}
      <div className="flex justify-between items-center mb-2">
        <p className="text-xs text-gray-500 font-medium">{title}</p>

        {badge && (
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${theme.badge}`}>
            {badge}
          </span>
        )}
      </div>

      {/* Value Row */}
      <div className="flex items-center justify-between">
        <h2 className={`text-2xl font-semibold ${theme.value}`}>
          {value}
        </h2>

        {trend && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded ${trendColor}`}>
            {trend}
          </span>
        )}
      </div>

      {/* Subtitle */}
      {sub && (
        <p className="text-xs text-gray-400 mt-2">
          {sub}
        </p>
      )}
    </div>
  );
}