"use client";
import ModulesTable from "@/components/project-manager/modules/ModulesTable";
import CreateModuleModal from "@/components/project-manager/modules/CreateModuleModal";
import ModuleHeader from "@/components/project-manager/modules/ModuleHeader";
import ModulesStats from "@/components/project-manager/modules/ModulesStats";
import ModuleTopbar from "@/components/project-manager/modules/ModuleTopbar";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProjects } from "@/store/slices/projectSlice";
import { fetchModules } from "@/store/slices/moduleSlice";
import { fetchUsers } from "@/store/slices/userSlice";

const page = () => {
  const dispatch = useDispatch();
  const [openModal, setOpenModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Debug logs
  const projects = useSelector((s) => s.projects?.items ?? []);
  const users = useSelector((s) => s.users?.users ?? []);
  const projectsError = useSelector((s) => s.projects?.error);
  const usersError = useSelector((s) => s.users?.error);
  const projectsLoading = useSelector((s) => s.projects?.loading);
  const usersLoading = useSelector((s) => s.users?.loading);
  
  console.log("Page - Projects:", projects);
  console.log("Page - Users:", users);
  console.log("Page - Projects Error:", projectsError);
  console.log("Page - Users Error:", usersError);
  console.log("Page - Projects Loading:", projectsLoading);
  console.log("Page - Users Loading:", usersLoading);

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchModules());
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <>
      <div className="flex-1 min-h-screen bg-gray-100 pt-20">
        <ModuleTopbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <div className="px-8 py-6 max-w-7xl mx-auto space-y-8">
          <ModuleHeader openModal={() => setOpenModal(true)} />

          <ModulesStats />
          <ModulesTable searchQuery={searchQuery} />
        </div>

        {openModal && (
          <CreateModuleModal closeModal={() => setOpenModal(false)} />
        )}
      </div>
    </>
  );
};

export default page;
