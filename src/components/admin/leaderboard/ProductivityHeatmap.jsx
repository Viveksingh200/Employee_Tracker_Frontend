"use client";

import { fetchHeatmap } from "@/store/slices/performanceSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function ProductivityHeatmap() {

  const dispatch = useDispatch();
  const heatmap = useSelector((state) => state.performance.heatmap);

  useEffect(() => {
    dispatch(fetchHeatmap());
  }, [dispatch]);

  // convert array to map for fast lookup
  const map = {};
  heatmap.forEach((d) => {
    map[d._id] = d.count;
  });

  // last 14 days
  const days = Array.from({ length: 14 }).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    return date.toISOString().split("T")[0];
  });

  const getColor = (count) => {
    if (!count) return "bg-gray-200";
    if (count < 2) return "bg-teal-200";
    if (count < 4) return "bg-teal-400";
    return "bg-teal-700";
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h3 className="font-semibold mb-4">
        Weekly Productivity Heatmap
      </h3>

      <div className="grid grid-cols-7 gap-2">
        {days.map((date, i) => (
          <div
            key={i}
            className={`h-6 rounded ${getColor(map[date])}`}
            title={`${date} → ${map[date] || 0} modules`}
          />
        ))}
      </div>
    </div>
  );
}