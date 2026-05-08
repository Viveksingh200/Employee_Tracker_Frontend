// // ProjectsTopbar.jsx
// "use client";

// import { Search } from "lucide-react";
// import { useSelector } from "react-redux";

// export default function ProjectsTopbar({
//   query,
//   setQuery
// }) {
//   const { user } = useSelector((state) => state.auth);

//   return (
//     <div className="fixed top-0 left-20 right-0 h-16 bg-white flex justify-between items-center px-2 md:px-8 shadow-sm z-40 gap-2">
//       <div className="">
//         <h1 className="text-sm md:text-xl md:font-semibold ">Projects</h1>
//         <p className="text-xs md:text-sm text-gray-500 md:block hidden">
//           Manage all projects
//         </p>
//       </div>

//       <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-xl w-96">
//         <Search size={18} className="mr-2 text-gray-400" />
//         <input
//           type="text"
//           placeholder="Search projects..."
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//           className="bg-transparent outline-none w-full text-sm"
//         />
//       </div>

//       <div className="flex md:gap-4 gap-2">

//         <div className="w-10 h-10 rounded-full overflow-hidden border border-gray-200">
//           {user?.profilePhoto ? (
//             <img
//               src={`http://localhost:5000${user.profilePhoto}`}
//               alt="Profile"
//               className="w-full h-full object-cover"
//             />
//           ) : (
//             <div className="w-full h-full bg-teal-600 text-white flex items-center justify-center text-sm font-semibold">
//               {user?.name?.charAt(0)?.toUpperCase() || "U"}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
