"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects } from "@/store/slices/projectSlice";
import ApprovalsTable from "./ApprovalsTable";
import PageSkeleton from "@/components/ui/PageSkeleton";

export default function AdminApprovalsPage() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const loading = useSelector((state) => state.projects.loading);

  if (loading) return <PageSkeleton />;

  return (
    <>
      {/* <ApprovalsTopbar /> */}

      <div className=" p-8 bg-slate-50 min-h-screen space-y-6">
        <ApprovalsTable />
      </div>
    </>
  );
}