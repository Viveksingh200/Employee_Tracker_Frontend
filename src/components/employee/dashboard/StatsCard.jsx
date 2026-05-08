// Reusable stat card: 
// active modules, pending modules, Hours Logged, Performance
// StatsCard → Responsible for one card only
// OverviewPanel → Responsible for stat section only.


// export default function StatsCard({ title, value, subtitle }) {
//   return (
//     <div className="bg-white p-4 rounded-xl shadow-sm">
//       <p className="text-sm text-gray-500">{title}</p>
//       <h2 className="text-2xl font-semibold mt-2">{value}</h2>
//       <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
//     </div>
//   );
// }


// =====================================================
// updated verdion


import { TrendingUp, TrendingDown } from "lucide-react";

export default function StatsCard({
  title,
  value,
  subtitle,
  badge,
  badgeColor,
  trend,
}) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm ">
      
      <div className="flex justify-between items-start">
        <h3 className="text-sm text-gray-500">{title}</h3>

        {badge && (
          <span className={`text-xs px-2 py-1 rounded-full ${badgeColor}`}>
            {badge}
          </span>
        )}
      </div>

      <h2 className="text-2xl font-semibold mt-2">{value}</h2>

      {/* ✅ Subtitle with Trend Icon */}
      <div className="flex items-center gap-1 mt-1 text-sm text-gray-500">
        
        {trend === "up" && (
          <TrendingUp size={14} className="text-green-600" />
        )}

        {trend === "down" && (
          <TrendingDown size={14} className="text-red-500" />
        )}

        <span>{subtitle}</span>
      </div>
    </div>
  );
}