// "use client";

// import { Search, Download, Plus } from "lucide-react";

// export default function TestingTopbar() {
//   return (
//     <div className="fixed top-0 left-20 right-0 h-16 bg-white flex items-center justify-between px-8 shadow-sm z-40">
      

//       <div>
//         <h1 className="text-2xl font-semibold text-slate-800">
//           Test & Handover
//         </h1>
//       </div>

//       <div className="flex items-center gap-4">

//         {/* Search */}
//         <div className="flex items-center bg-slate-100 px-4 py-2 rounded-xl w-80 focus-within:ring-2 focus-within:ring-indigo-500">
//           <Search size={16} className="mr-2 text-slate-400" />
//           <input
//             placeholder="Search modules..."
//             className="bg-transparent outline-none text-sm w-full"
//           />
//         </div>

//         {/* Export */}
//         <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 text-sm hover:bg-slate-100 transition">
//           <Download size={16} />
//           Export Report
//         </button>

//         {/* New Test */}
//         <button className="flex items-center gap-2 px-5 py-2 rounded-xl bg-indigo-600 text-white text-sm hover:bg-indigo-700 transition">
//           <Plus size={16} />
//           New Test Cycle
//         </button>

//       </div>
//     </div>
//   );
// }