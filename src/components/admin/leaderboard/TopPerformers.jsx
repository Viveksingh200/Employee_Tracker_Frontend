"use client";

import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTopPerformers,
  fetchAllPerformers,
} from "@/store/slices/performanceSlice";

export default function TopPerformers() {
  const dispatch = useDispatch();

  // ✅ separate states
  const topPerformers = useSelector(
    (state) => state.performance.topPerformers || []
  );

  const allPerformers = useSelector(
    (state) => state.performance.performers || []
  );

  const [activeTab, setActiveTab] = useState("TOP");
  const [search, setSearch] = useState("");

  // ✅ fetch based on tab
  useEffect(() => {
    if (activeTab === "TOP") {
      dispatch(fetchTopPerformers());
    } else {
      dispatch(fetchAllPerformers());
    }
  }, [dispatch, activeTab]);

  // ✅ choose correct data source
  const performers =
    activeTab === "TOP" ? topPerformers : allPerformers;

  /* ================= FILTER ================= */

  const filtered = performers.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  /* ================= DATA ================= */

  const data =
    activeTab === "TOP"
      ? filtered // ✅ backend already limited
      : filtered;

  return (
    <div className="rounded-2xl bg-white/80 backdrop-blur-sm border border-slate-200/60 
                    shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_rgba(0,0,0,0.06)]
                    p-6">

      {/* Tabs */}
      <div className="flex gap-6 text-sm font-semibold mb-6">
        <button
          onClick={() => setActiveTab("TOP")}
          className={`pb-2 ${
            activeTab === "TOP"
              ? "border-b-2 border-emerald-600 text-emerald-600"
              : "text-slate-500"
          }`}
        >
          Top Performers
        </button>

        <button
          onClick={() => setActiveTab("ALL")}
          className={`pb-2 ${
            activeTab === "ALL"
              ? "border-b-2 border-emerald-600 text-emerald-600"
              : "text-slate-500"
          }`}
        >
          All Employees
        </button>
      </div>

      {/* Search */}
      <div className="flex items-center bg-slate-100 px-4 py-2 rounded-xl mb-6">
        <Search size={14} className="mr-2 text-slate-400" />
        <input
          placeholder="Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-transparent outline-none text-sm w-full"
        />
      </div>

      {/* Table Header */}
      <div className="grid grid-cols-4 text-xs font-medium text-slate-500 mb-4">
        <span>Employee</span>
        <span>Role</span>
        <span className="text-center">Score</span>
        <span className="text-right">Modules</span>
      </div>

      {/* Rows */}
      <div className="space-y-4">
        {data.map((emp, i) => (
          <div
            key={i}
            className="grid grid-cols-4 items-center text-sm border-b border-slate-100 pb-3"
          >
            <span className="font-medium">{emp.name}</span>

            <span className="text-slate-500">
              {emp.role || "Developer"}
            </span>

            <div className="flex justify-center">
              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  emp.score >= 9
                    ? "bg-emerald-100 text-emerald-700"
                    : emp.score >= 7
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {emp.score}
              </span>
            </div>

            <div className="text-right">
              <p className="font-medium">{emp.modules}</p>

              <div className="w-full h-1 bg-slate-100 rounded mt-2">
                <div
                  className="h-1 bg-emerald-500 rounded"
                  style={{ width: `${emp.score * 10}%` }}
                />
              </div>
            </div>
          </div>
        ))}

        {/* Empty State */}
        {data.length === 0 && (
          <p className="text-center text-slate-400 text-sm">
            No data found
          </p>
        )}
      </div>
    </div>
  );
}