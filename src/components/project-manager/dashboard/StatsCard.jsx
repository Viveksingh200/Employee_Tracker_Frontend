export default function StatsCard({ title, value, sub, trend, badge }) {
  const trendColor =
    trend?.startsWith("-")
      ? "text-red-600 bg-red-50"
      : "text-green-600 bg-green-50";

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow active:scale-[0.98] cursor-pointer group">
      {/* Top Row */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex flex-col gap-1">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{title}</p>
          <h2 className="text-2xl font-black text-gray-900 leading-none tracking-tight">
            {value}
          </h2>
        </div>

        {badge && (
          <span className="text-[10px] px-2.5 py-1 rounded-lg bg-teal-50 text-teal-600 font-bold uppercase tracking-wider border border-teal-100">
            {badge}
          </span>
        )}
      </div>

      {/* Footer Row */}
      <div className="flex items-center gap-2 mt-2">
        {trend && (
          <div className={`flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-bold ${trendColor}`}>
            {trend}
          </div>
        )}
        
        {sub && (
          <p className="text-[11px] text-gray-400 font-medium">
            {sub}
          </p>
        )}
      </div>
    </div>
  );
}