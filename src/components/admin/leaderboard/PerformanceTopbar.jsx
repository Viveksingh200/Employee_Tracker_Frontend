// "use client";

// import { Search, CalendarDays, Users } from "lucide-react";

// export default function PerformanceTopbar() {
//   return (
//     <div className="fixed top-0 left-20 right-0 h-16 bg-white flex items-center justify-between px-8 shadow-sm z-40">

//       <div>
//         <h1 className="text-xl font-semibold">Performance Lab</h1>
//         <p className="text-sm text-slate-500">
//           Employee KPIs & productivity analytics
//         </p>
//       </div>

//       <div className="flex items-center gap-4">

//         {/* Search */}
//         <div className="flex items-center bg-slate-100 px-4 py-2 rounded-xl w-80 focus-within:ring-2 focus-within:ring-teal-500">
//           <Search size={16} className="mr-2 text-slate-400" />
//           <input
//             placeholder="Search employee, squad, project..."
//             className="bg-transparent outline-none text-sm w-full"
//           />
//         </div>

//         {/* Employees Filter */}
//         <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm transition">
//           <Users size={16} />
//           All Employees
//         </button>

//         {/* Date Filter */}
//         <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-sm transition">
//           <CalendarDays size={16} />
//           Last 30 Days
//         </button>

//       </div>
//     </div>
//   );
// }