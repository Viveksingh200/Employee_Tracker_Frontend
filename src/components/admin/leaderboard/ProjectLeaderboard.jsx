"use client";

import { fetchProjectLeaderboard } from "@/store/slices/performanceSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";


export default function ProjectLeaderboard() {

  const dispatch = useDispatch();

  const projects = useSelector(
    (state) => state.performance.leaderboard
  );

  // ✅ FETCH DATA
  useEffect(() => {
    dispatch(fetchProjectLeaderboard());
  }, [dispatch]);

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm">
      <h3 className="font-semibold mb-4">
        Project Leaderboard
      </h3>

      <div className="space-y-4 text-sm">

        {projects.length === 0 ? (
          <p>No data available</p>
        ) : (
          projects.map((p, i) => (
            <div key={i} className="flex justify-between">
              <span>{p.name}</span>
              <span className="font-medium">
                Score: {Math.round(p.score * 10)}
              </span>
            </div>
          ))
        )}

      </div>
    </div>
  );
}