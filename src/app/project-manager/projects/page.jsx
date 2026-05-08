"use client";
import ProjectsTable from "@/components/project-manager/projects/ProjectsTable";
import PageHeader from "@/components/project-manager/projects/PageHeader";
import ProjectTopbar from "@/components/project-manager/projects/ProjectTopbar";
import StatsSection from "@/components/project-manager/projects/StatsSection";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchProjects } from "@/store/slices/projectSlice";
import { fetchModules } from "@/store/slices/moduleSlice";
import { fetchUsers } from "@/store/slices/userSlice";

export default function page() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchModules());
    dispatch(fetchUsers());
  }, []);
  
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      <ProjectTopbar />

      <div className="px-6 lg:px-8 py-8 max-w-7xl mx-auto space-y-8">
        {/* Enhanced Header Section */}
        <PageHeader />
        
        {/* Stats Section */}
        <StatsSection />
        
        {/* Projects Table Section */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <ProjectsTable />
        </div>
      </div>
    </div>
  );
}
