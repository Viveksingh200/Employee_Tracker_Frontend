"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchTestingDashboard,
  fetchTestingProjects,
  fetchTestingBugs,
} from "@/store/slices/testingSlice";
// import TestingTopbar from "./TestingTopbar";
import TestingStats from "./TestingStats";
import TestCyclesTable from "./TestCyclesTable";
import PageSkeleton from "@/components/ui/PageSkeleton";

export default function AdminTestingPage() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchTestingDashboard());
    dispatch(fetchTestingProjects());
    dispatch(fetchTestingBugs());
  }, [dispatch]);

  const loading = useSelector(
    (state) =>
      state.testing.loading.dashboard ||
      state.testing.loading.projects ||
      state.testing.loading.bugs
  );

  if (loading) return <PageSkeleton />;

  return (
    <>
      {/* <TestingTopbar /> */}

      <div className="mt-8 px-8 pb-10 bg-[#f6f8fb] min-h-screen space-y-8">
        <TestingStats />
        <TestCyclesTable />
      </div>
    </>
  );
}