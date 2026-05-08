// "use client";

// import { Search, Bell } from "lucide-react";
// import { useSelector } from "react-redux";

// export default function WorklogTopbar() {
//   const { user } = useSelector((state) => state.auth);

//   return (
//     <div className="fixed top-0 left-20 right-0 h-16 bg-white flex items-center justify-between px-8 shadow-sm z-40">
//       {/* Left Section */}
//       <div>
//         <h1 className="text-xl font-semibold">Worklogs</h1>
//         <p className="text-sm text-gray-500">
//           Review & approve employee submissions
//         </p>
//       </div>

//       {/* Search Section */}
//       <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-xl w-96">
//         <Search size={18} className="mr-2 text-gray-400" />
//         <input
//           type="text"
//           placeholder="Search employee, project, module..."
//           className="bg-transparent outline-none w-full text-sm"
//         />
//       </div>

//       {/* Right Section */}
//       <div className="flex items-center gap-6">

//         {/* Profile Avatar */}
//         <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200">
//           {user?.profilePhoto ? (
//             <img
//               src={`http://localhost:5000${user.profilePhoto}`}
//               alt="Profile"
//               className="w-full h-full object-cover"
//             />
//           ) : (
//             <div className="w-full h-full bg-gray-200 flex items-center justify-center font-medium text-gray-700">
//               {user?.name?.charAt(0)?.toUpperCase() || "U"}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
