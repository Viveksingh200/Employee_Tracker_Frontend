// "use client";

// import { useState } from "react";
// import { Search, Bell, SlidersHorizontal, Check } from "lucide-react";
// import { useDispatch, useSelector } from "react-redux";
// import { setSearch, setStatus } from "@/store/slices/approvalSlice";

// export default function ApprovalsTopbar() {
//   const dispatch = useDispatch();
//   const { user } = useSelector((state) => state.auth);
//   const { search, status } = useSelector((s) => s.approvals);

//   const [openFilter, setOpenFilter] = useState(false);

//   const statuses = [
//     { label: "All Status", value: "ALL" },
//     { label: "Active", value: "ACTIVE" },
//     { label: "Archived", value: "ARCHIVED" },
//   ];

//   return (
//     <div className="fixed top-0 left-20 right-0 h-16 bg-white border-b border-slate-200 px-8 flex items-center justify-between z-40">
//       {/* LEFT */}
//       <div>
//         <h1 className="text-xl font-semibold text-slate-800">
//           Pending Approvals
//         </h1>
//         <p className="text-sm text-slate-500">
//           Review and approve employee submissions
//         </p>
//       </div>

//       {/* CENTER */}
//       <div className="hidden md:flex items-center gap-6">
//         {/* Search */}
//         <div className="flex items-center bg-slate-100 px-4 py-2 rounded-xl w-80 transition focus-within:ring-2 focus-within:ring-teal-500">
//           <Search size={18} className="mr-2 text-slate-400" />
//           <input
//             value={search}
//             onChange={(e) => dispatch(setSearch(e.target.value))}
//             type="text"
//             placeholder="Search projects, employees..."
//             className="bg-transparent outline-none w-full text-sm"
//           />
//         </div>
//       </div>

//       {/* RIGHT */}
//       <div className="flex items-center gap-6">
//         <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200">
//           {user?.profilePhoto ? (
//             <img
//               src={`http://localhost:5000${user.profilePhoto}`}
//               alt="Profile"
//               className="w-full h-full object-cover"
//             />
//           ) : (
//             <div className="w-full h-full bg-teal-500 flex items-center justify-center text-white font-semibold">
//               {user?.name?.charAt(0)?.toUpperCase() || "A"}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
