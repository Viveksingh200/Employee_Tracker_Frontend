// Donut charts :
// completed, in progress, rejected

// export default function TaskStatus() {
//   const completed = 12;
//   const inProgress = 5;
//   const rejected = 2;

//   const total = completed + inProgress + rejected;

//   const completedPercent = (completed / total) * 100;
//   const inProgressPercent = (inProgress / total) * 100;
//   const rejectedPercent = (rejected / total) * 100;

//   return (
//     <div className="bg-white p-6 rounded-xl shadow-sm">
//       <h2 className="text-lg font-semibold mb-4">Task Status</h2>

//       {/* Multi Color Progress Circle */}
//       <div className="flex justify-center mb-6">
//         <div
//           className="w-36 h-36 rounded-full flex items-center justify-center relative"
//           style={{
//             background: `conic-gradient(
//               #10b981 0% ${completedPercent}%,
//               #f59e0b ${completedPercent}% ${
//               completedPercent + inProgressPercent
//             }%,
//               #ef4444 ${
//                 completedPercent + inProgressPercent
//               }% 100%
//             )`,
//           }}
//         >
//           {/* Inner White Circle */}
//           <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-xl font-semibold">
//             {Math.round(completedPercent)}%
//           </div>
//         </div>
//       </div>

//       {/* Legend */}
//       <div className="space-y-2 text-sm">
//         <p className="text-green-600">● Completed: {completed}</p>
//         <p className="text-yellow-500">● In Progress: {inProgress}</p>
//         <p className="text-red-500">● Rejected: {rejected}</p>
//       </div>
//     </div>
//   );
// }

// ===========================================================================
"use client";

import { useEffect, useState } from "react";

export default function TaskStatus() {
  // ✅ Data (later comes from API)
  const completed = 12;
  const inProgress = 5;
  const rejected = 2;

  const total = completed + inProgress + rejected;

  const completedPercent = (completed / total) * 100;
  const inProgressPercent = (inProgress / total) * 100;
  const rejectedPercent = (rejected / total) * 100;

  // ✅ animation state
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(completedPercent);
    }, 200);
    return () => clearTimeout(timer);
  }, [completedPercent]);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <h2 className="text-lg font-semibold mb-1">Task Status</h2>
      <p className="text-sm text-gray-500 mb-6">
        Current workload distribution
      </p>

      {/* DONUT CHART */}
      <div className="flex justify-center mb-6">
        <div
          className="relative w-40 h-40 rounded-full transition-all duration-1000"
          style={{
            background: `conic-gradient(
              #10b981 0% ${completedPercent}%,
              #f59e0b ${completedPercent}% ${
              completedPercent + inProgressPercent
            }%,
              #ef4444 ${
                completedPercent + inProgressPercent
              }% 100%
            )`,
          }}
        >
          {/* Inner circle */}
          <div className="absolute inset-6 bg-white rounded-full flex flex-col items-center justify-center">
            <span className="text-2xl font-semibold">
              {Math.round(progress)}%
            </span>
            <span className="text-xs text-gray-500">
              Completion
            </span>
          </div>
        </div>
      </div>

      {/* LEGEND */}
      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <p className="text-green-600">● Completed</p>
          <span>{completed}</span>
        </div>

        <div className="flex justify-between">
          <p className="text-yellow-500">● In Progress</p>
          <span>{inProgress}</span>
        </div>

        <div className="flex justify-between">
          <p className="text-red-500">● Rejected</p>
          <span>{rejected}</span>
        </div>
      </div>
    </div>
  );
}