"use client";

import { useState, useCallback } from "react";
import ProjectManagerPage from "@/components/project-manager/dashboard/ProjectManagerPage";
import Topbar from "@/components/project-manager/dashboard/Topbar";

const page = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");

  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  const handleFilterChange = useCallback((filter) => {
    setFilterType(filter);
  }, []);

  return (
    <div>
      <Topbar onSearch={handleSearch} onFilterChange={handleFilterChange} />
      <ProjectManagerPage 
        searchQuery={searchQuery} 
        filterType={filterType}
      />
    </div>
  );
};

export default page;