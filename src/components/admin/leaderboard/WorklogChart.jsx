"use client";

import { useSelector } from "react-redux";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function WorklogChart() {

  const data = useSelector(
    (state) => state.performance.moduleTrend
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">

      <h3 className="font-semibold mb-4">
        Module Approval Trend
      </h3>

      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data}>
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />

          <Area
            type="monotone"
            dataKey="modules"
            stroke="#0d9488"
            fill="#14b8a6"
          />

        </AreaChart>
      </ResponsiveContainer>

    </div>
  );
}