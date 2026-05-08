"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchApprovals } from "@/store/slices/approvalSlice";
import ApprovalTopbar from "@/components/project-manager/approval/ApprovalTopbar";
import ApprovalsPage from "@/components/project-manager/approval/ApprovalsPage";

export default function Page() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchApprovals());
  }, [dispatch]);

  return (
    <div>
      <ApprovalTopbar />
      <ApprovalsPage />
    </div>
  );
}