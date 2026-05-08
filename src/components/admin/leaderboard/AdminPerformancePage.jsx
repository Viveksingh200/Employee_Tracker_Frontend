"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchPerformanceStats,
  fetchModuleTrend,
  fetchProjectLeaderboard,
  fetchTopPerformers,
} from "@/store/slices/performanceSlice";

// import PerformanceTopbar from "./PerformanceTopbar";
import WorklogChart from "./WorklogChart";
import RadarPerformance from "./RadarPerformance";
import ProjectLeaderboard from "./ProjectLeaderboard";
import TopPerformers from "./TopPerformers";
import ProductivityHeatmap from "./ProductivityHeatmap";
import StatsCards from "./StatCards";
import PageSkeleton from "@/components/ui/PageSkeleton";

export default function AdminPerformancePage() {

  const dispatch = useDispatch();

  useEffect(() => {

    dispatch(fetchPerformanceStats());
    dispatch(fetchModuleTrend());
    dispatch(fetchProjectLeaderboard());
    dispatch(fetchTopPerformers());

  }, [dispatch]);

  // const loading = useSelector((state) => state.performance.loading);

  // if (loading) return <PageSkeleton />;

  return (
    <>
      {/* <PerformanceTopbar /> */}

      <div className=" p-8 bg-slate-50 min-h-screen space-y-8">
        <StatsCards />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <WorklogChart />
          <RadarPerformance />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <ProjectLeaderboard />
          <ProductivityHeatmap />
          <TopPerformers />
        </div>
      </div>
    </>
  );
}