"use client";

import { fetchTeamSkillRadar, selectTeamRadar } from "@/store/slices/performanceSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";


import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";

export default function RadarPerformance() {
  const dispatch = useDispatch();
  const data = useSelector(selectTeamRadar);

  useEffect(() => {
    dispatch(fetchTeamSkillRadar());
  }, [dispatch]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <h3 className="font-semibold mb-4">
        Team Skill Performance Radar
      </h3>

      <ResponsiveContainer width="100%" height={250}>
        <RadarChart data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="skill" />

          <Radar
            dataKey="score"
            stroke="#0d9488"
            fill="#14b8a6"
            fillOpacity={0.6}
          />

        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}