"use client";

import { useMemo, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { approveApproval, rejectApproval, fetchApprovals } from "@/store/slices/approvalSlice";
import { fetchProjects } from "@/store/slices/projectSlice";
import ApprovalTableRow from "./ApprovalTableRow";
import Skeleton from "@/components/ui/Skeleton";

export default function ApprovalsTable() {
  const dispatch = useDispatch();
  const { items: approvals = [], loading: approvalsLoading } = useSelector(
    (state) => state.approvals
  );
  const { items: projects, loading: projectsLoading } = useSelector((state) => state.projects);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchApprovals());
    dispatch(fetchProjects());
  }, [dispatch]);

  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { label: "All Pending", value: "all" },
    { label: "Urgent", value: "urgent" },
    { label: "On Hold", value: "hold" },
  ];

  const mapStatus = (itemStatus) => {
    const status = (itemStatus || "").toLowerCase();
    if (status === "pending" || status === "testing_completed") return "pending";
    if (status === "under_testing" || status === "at_risk" || status === "blocked") return "overdue";
    return "review";
  };

  const filteredApprovals = useMemo(() => {
    const currentApprovals = Array.isArray(approvals) ? approvals : [];
    const currentProjects = Array.isArray(projects) ? projects : [];

    if (!user) return [];

    const currentUserId = user._id || user.id || user.uid;
    const currentUserName = user.name || user.userName || user.username;

    // Filter by manager's projects first (Ultra-Robust)
    const managerProjectIds = currentProjects.filter((p) => {
      const pm = p.projectManager || p.assignedTo || p.manager;
      const pmId = (pm?._id || pm?.id || pm)?.toString();
      const pmName = (pm?.name || pm?.userName || pm?.username || pm?.fullName)?.toLowerCase();
      
      const isMeId = pmId === currentUserId?.toString();
      const isMeName = pmName === currentUserName?.toLowerCase();
      
      return isMeId || isMeName;
    }).map(p => p._id?.toString());

    const baseApprovals = currentApprovals.filter((a) => {
      const pid = (a.projectId?._id || a.projectId)?.toString();
      return managerProjectIds.includes(pid);
    });

    const mapped = baseApprovals.map((item) => ({
      raw: item,
      rowStatus: mapStatus(item.status),
    }));

    if (activeFilter === "urgent") {
      return mapped.filter((a) => a.rowStatus === "overdue");
    }

    if (activeFilter === "hold") {
      return mapped.filter(
        (a) =>
          a.raw.status === "ARCHIVED" ||
          a.raw.status === "ON_HOLD" ||
          a.raw.status === "PAUSED"
      );
    }

    return mapped;
  }, [approvals, projects, user, activeFilter]);

  if (approvalsLoading || projectsLoading) {
    return (
      <div className="mt-8 px-6 lg:px-10 mb-12 space-y-4">
        <Skeleton className="h-16 w-full rounded-2xl" />
        <Skeleton className="h-[400px] w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="mt-8 px-6 lg:px-10 mb-12">
      {/* Table Header */}
      <div className="bg-white rounded-t-3xl border border-gray-100 px-8 py-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Module Approvals
            </h2>
            <p className="text-sm text-gray-500 mt-1">Review and approve completed tasks from your team</p>
          </div>
          
          <div className="flex items-center bg-gray-50 p-1 rounded-xl border border-gray-100">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                  activeFilter === filter.value
                    ? "bg-white text-cyan-600 shadow-sm"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border-x border-b border-gray-100 rounded-b-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">MODULE NAME</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">PROJECT</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">DEVELOPER</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">COMPLETION</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">DEADLINE</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest">STATUS</th>
                <th className="px-8 py-5 text-xs font-bold text-gray-400 uppercase tracking-widest text-right">ACTIONS</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-50">
              {filteredApprovals.length > 0 ? (
                filteredApprovals.map(({ raw, rowStatus }) => (
                  <ApprovalTableRow
                    key={raw._id}
                    itemId={raw._id}
                    moduleName={raw.name || "Untitled Module"}
                    moduleId={raw._id || ""}
                    project={raw.projectId?.name || raw.project || "-"}
                    // Using developer/assignedTo for the 'Developer' row
                    manager={raw.developer?.name || raw.assignedTo?.name || "Unassigned"}
                    completionDate={
                      raw.updatedAt ? new Date(raw.updatedAt).toLocaleDateString() : "-"
                    }
                    deadline={
                      raw.deadline ? new Date(raw.deadline).toLocaleDateString() : "-"
                    }
                    status={rowStatus}
                    onApprove={() => dispatch(approveApproval(raw._id))}
                    onReject={() => dispatch(rejectApproval(raw._id))}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center justify-center text-gray-400">
                      <p className="text-lg font-medium">No pending approvals</p>
                      <p className="text-sm">Great job! Your queue is clear.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination (Optional/Updated) */}
      {filteredApprovals.length > 5 && (
        <div className="flex justify-between items-center mt-6 px-8 py-4 bg-white border border-gray-100 rounded-3xl shadow-sm">
          <p className="text-sm text-gray-500 font-medium">
            Showing <span className="text-gray-900">{filteredApprovals.length}</span> approvals
          </p>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-100 rounded-xl text-sm font-medium hover:bg-gray-50 transition">Previous</button>
            <button className="px-4 py-2 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition">Next</button>
          </div>
        </div>
      )}
    </div>
  );
}

