import { getProjects, updateProjectStatus } from "./projectService";

export const getPendingApprovals = async () => {
  const projects = await getProjects();

  const data = Array.isArray(projects)
    ? projects
    : projects.projects || projects.data || [];

  return data.filter((p) => p.status === "TESTING_COMPLETED");
};

export const approveItem = async (id) => {
  return await updateProjectStatus(id, "APPROVED");
};

export const rejectItem = async (id) => {
  return await updateProjectStatus(id, "IN_PROGRESS");
};
