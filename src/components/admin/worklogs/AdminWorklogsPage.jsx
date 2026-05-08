"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

// import WorklogTopbar from "./WorklogTopbar";
import WorklogTable from "./WorklogTable";
import PageSkeleton from "@/components/ui/PageSkeleton";

import {
  fetchWorklogs,
  updateWorklog,
  deleteWorklog
} from "@/store/slices/worklogSlice";

export default function AdminWorklogsPage() {

  const dispatch = useDispatch();

  const { logs, loading } = useSelector((state) => state.worklogs);

  const [selectedLog, setSelectedLog] = useState(null);

  useEffect(() => {
    dispatch(fetchWorklogs());
  }, [dispatch]);

  // const handleApprove = (id) => {
  //   dispatch(updateWorklog({
  //     id,
  //     data: { status: "Approved" }
  //   }));
  // };

  // const handleReject = (id) => {
  //   dispatch(updateWorklog({
  //     id,
  //     data: { status: "Rejected" }
  //   }));
  // };

  const handleView = (log) => {
    setSelectedLog(log);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this worklog?")) {
      dispatch(deleteWorklog(id));
    }
  };

  const handleDeleteAll = async () => {
    if (
      window.confirm(
        "Are you sure you want to delete ALL worklogs? This action cannot be undone."
      )
    ) {
      // Loop through all logs and delete them
      await Promise.all(logs.map((log) => dispatch(deleteWorklog(log._id))));
    }
  };

  if (loading && !logs.length) return <PageSkeleton />;

  return (
    <>
      {/* <WorklogTopbar /> */}

      <div className=" p-8">
        
        <div className="flex justify-end mb-4">
          <button
            onClick={handleDeleteAll}
            disabled={!logs?.length}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
              logs?.length
                ? "bg-red-50 text-red-600 hover:bg-red-100"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            Delete All Worklogs
          </button>
        </div>

        <WorklogTable
          worklogs={logs}
          // onApprove={handleApprove}
          // onReject={handleReject}
          onView={handleView}
          onDelete={handleDelete}
        />

      </div>

      {/* Modal */}
      {selectedLog && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

          <div className="bg-white w-175 rounded-xl shadow-lg p-6 space-y-4">

            <div className="flex justify-between">
              <h2 className="text-lg font-semibold">
                Worklog Details
              </h2>

              <button
                onClick={() => setSelectedLog(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">

              <div>
                <p className="text-gray-500">Employee</p>
                <p className="font-medium">
                  {selectedLog.employee?.name}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Project</p>
                <p className="font-medium">
                  {selectedLog.project?.name}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Module</p>
                <p className="font-medium">
                  {selectedLog.module?.name}
                </p>
              </div>

              <div>
                <p className="text-gray-500">Date</p>
                <p className="font-medium">
                  {new Date(selectedLog.createdAt).toLocaleDateString()}
                </p>
              </div>

            </div>

            <div>
              <p className="text-gray-500 text-sm mb-1">
                Work Summary
              </p>

              <div className="bg-gray-50 p-3 rounded-lg text-sm">
                {selectedLog.description}
              </div>
            </div>

            {selectedLog.screenShot && (
              <img
                src={selectedLog.screenShot}
                className="w-full h-64 object-cover rounded-lg border"
              />
            )}

            {/* {selectedLog.status === "Pending" && (
              <div className="flex justify-end gap-3 pt-4">

                <button
                  onClick={() => {
                    handleReject(selectedLog._id);
                    setSelectedLog(null);
                  }}
                  className="px-4 py-2 bg-red-100 text-red-600 rounded-lg text-sm"
                >
                  Reject
                </button>

                <button
                  onClick={() => {
                    handleApprove(selectedLog._id);
                    setSelectedLog(null);
                  }}
                  className="px-4 py-2 bg-green-100 text-green-600 rounded-lg text-sm"
                >
                  Approve
                </button>

              </div>
            )} */}

          </div>

        </div>
      )}
    </>
  );
}