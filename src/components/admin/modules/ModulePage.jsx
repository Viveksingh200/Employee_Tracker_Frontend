"use client";

import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import ModuleStats from "./ModuleStats";
import ModuleTable from "./ModuleTable";
import { selectModuleStats, fetchModules } from "@/store/slices/moduleSlice";
import PageSkeleton from "@/components/ui/PageSkeleton";

export default function ModulesPage() {

  const dispatch = useDispatch();
  const moduleStats = useSelector(selectModuleStats);

  useEffect(() => {
    dispatch(fetchModules());
  }, [dispatch]);

  const stats = [
    {
      label: "Active Modules",
      value: moduleStats.activeModules,
      hint: "Currently in development",
    },
    {
      label: "Total Modules",
      value: moduleStats.totalModules,
      hint: "All created modules",
    },
    {
      label: "Completed Modules",
      value: moduleStats.completedModules,
      hint: "Successfully finished",
    },
    {
      label: "Overdue Modules",
      value: moduleStats.overdueModules,
      hint: "Deadline exceeded",
    },
  ];

  const loading = useSelector((state) => state.modules.loading);

  if (loading) return <PageSkeleton />;

  return (
    <div className="mt-8 px-6 lg:px-10">
      <ModuleStats stats={stats} />

      <div>
        <ModuleTable />
      </div>
    </div>
  );
}