"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchWorklogs } from "@/store/slices/worklogSlice";


import WorklogsTable from "./WorklogsTable";
import WorklogFilters from "./WorklogFilters";

export default function WorklogsPage() {
  const dispatch = useDispatch();
  const { logs, loading } = useSelector((state) => state.worklogs);

  useEffect(() => {
    dispatch(fetchWorklogs());
  }, [dispatch]);

  return (
    <div className="p-4 md:p-6 space-y-6">

      <h1 className="text-2xl font-semibold">
        Daily Work Logs
      </h1>

      <WorklogFilters />

      <WorklogsTable logs={logs} loading={loading} />

    </div>
  );
}
