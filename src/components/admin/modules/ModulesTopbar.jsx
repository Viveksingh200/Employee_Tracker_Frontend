// "use client";

// import { Search, Bell } from "lucide-react";
// import { useSelector } from "react-redux";

// export default function ModulesTopbar() {
//   const { user } = useSelector((state) => state.auth);

//   const initials = user?.name
//     ? user.name
//         .split(" ")
//         .map((n) => n[0])
//         .join("")
//         .slice(0, 2)
//         .toUpperCase()
//     : "U";

//   return (
//     <div className="fixed top-0 left-20 right-0 h-16 bg-white border-b border-gray-200 z-40">

//       <div className="max-w-[1400px] mx-auto h-full px-6 flex items-center justify-between">

//         {/* Left */}
//         <div>
//           <h1 className="text-lg font-semibold text-gray-800">
//             Modules Overview
//           </h1>

//           <p className="text-xs text-gray-500">
//             Admin oversight of modules managed by project leads.
//           </p>
//         </div>

//         {/* Search */}
//         <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-full w-80">
//           <Search size={16} className="text-gray-400 mr-2" />

//           <input
//             type="text"
//             placeholder="Search module"
//             className="bg-transparent outline-none w-full text-sm"
//           />
//         </div>

//         {/* Right */}
//         <div className="flex items-center gap-6">

//           {/* Notification
//           <div className="relative">
//             <Bell size={18} className="text-gray-600" />

//             <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full">
//               3
//             </span>
//           </div> */}

//           {/* User */}
//           <div className="flex items-center gap-3">

//             <div className="text-right hidden md:block">
//               <p className="text-sm font-medium text-gray-800">
//                 {user?.name || "User"}
//               </p>

//               <p className="text-xs text-gray-500">
//                 {user?.role || "Admin"}
//               </p>
//             </div>

//             <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200">
//               {user?.profilePhoto ? (
//                 <img
//                   src={`http://localhost:5000${user.profilePhoto}`}
//                   alt="Profile"
//                   className="w-full h-full object-cover"
//                 />
//               ) : (
//                 <div className="w-full h-full bg-teal-600 text-white flex items-center justify-center text-sm font-semibold">
//                   {initials}
//                 </div>
//               )}
//             </div>

//           </div>
//         </div>

//       </div>
//     </div>
//   );
// }