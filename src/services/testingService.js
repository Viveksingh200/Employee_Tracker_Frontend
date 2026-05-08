// src/services/testingService.js
import API from "./api";

const PROJECT_STATUS = {
  PENDING: "PENDING",
  APPROVED: "APPROVED",
  IN_PROGRESS: "IN_PROGRESS",
  UNDER_TESTING: "UNDER_TESTING",
  TESTING_COMPLETED: "TESTING_COMPLETED",
};

const normalizeProjectsResponse = (data) => {
  // backend kabhi array de sakta hai, kabhi { projects: [] }, kabhi { data: [] }
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.projects)) return data.projects;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.result)) return data.result;
  return [];
};

const mapProjectForTestingDashboard = (project) => ({
  ...project,
  managerName:
    project?.managerName ||
    project?.projectManager?.fullName ||
    project?.projectManager?.name ||
    project?.assignedTo?.fullName ||
    project?.assignedTo?.name ||
    project?.assignedTo?.email ||
    "Not Assigned",
});

const getTestingRelevantProjects = (projects = []) => {
  return projects
    .filter((project) =>
      [
        PROJECT_STATUS.IN_PROGRESS,
        PROJECT_STATUS.UNDER_TESTING,
        PROJECT_STATUS.TESTING_COMPLETED,
      ].includes(project?.status)
    )
    .map(mapProjectForTestingDashboard);
};

// Dashboard
export const getTestingDashboardApi = async () => {
  const res = await API.get("/project/get-projects");
  const allProjects = normalizeProjectsResponse(res.data);
  const projects = getTestingRelevantProjects(allProjects);

  const totalProjects = projects.length;
  const testingCompleted = projects.filter(
    (p) => p.status === PROJECT_STATUS.TESTING_COMPLETED
  ).length;

  const inProgress = projects.filter(
    (p) => p.status === PROJECT_STATUS.UNDER_TESTING
  ).length;

  const pendingTesting = projects.filter(
    (p) => p.status === PROJECT_STATUS.IN_PROGRESS
  ).length;

  return {
    totalProjects,
    testingCompleted,
    pendingTesting,
    inProgress,
    projects,
  };
};

// Projects
export const getTestingProjectsApi = async () => {
  const res = await API.get("/project/get-projects");
  const allProjects = normalizeProjectsResponse(res.data);

  return getTestingRelevantProjects(allProjects);
};

// project status update through project route only
export const validatePhaseApi = async ({ id }) => {
  const res = await API.patch(`/project/status/${id}`, {
    status: PROJECT_STATUS.UNDER_TESTING,
  });

  return res.data;
};

export const markPhaseCompletedApi = async ({ id }) => {
  const res = await API.patch(`/project/status/${id}`, {
    status: PROJECT_STATUS.TESTING_COMPLETED,
  });

  return res.data;
};

// Bugs
export const getBugsApi = async () => {
  const res = await API.get("/testing/bugs");
  return res.data;
};

export const createBugApi = async (data) => {
  const res = await API.post("/testing/bugs", data);
  return res.data;
};

export const updateBugStatusApi = async ({ bugId, status }) => {
  const res = await API.put(`/testing/bugs/${bugId}/status`, { status });
  return res.data;
};

// Leaderboard
export const getLeaderboardApi = async () => {
  const res = await API.get("/testing/leaderboard");
  return res.data;
};