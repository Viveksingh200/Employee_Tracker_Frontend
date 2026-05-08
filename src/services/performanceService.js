import API from "./api";

/* ================================
   PERFORMANCE STATS
================================ */

export const getPerformanceStats = async () => {
  const res = await API.get("/performance/stats");
  return res.data;
};

/* ================================
   MODULE COMPLETION TREND
================================ */

export const getModuleTrend = async () => {
  const res = await API.get("/performance/trend");
  return res.data;
};

/* ================================
   PROJECT LEADERBOARD
================================ */

export const getProjectLeaderboard = async () => {
  const res = await API.get("/performance/project-leaderboard");
  return res.data;
};

/* ================================
   TOP PERFORMERS
================================ */

export const getTopPerformers = async () => {
  const res = await API.get("/performance/top-performers");
  return res.data;
};

export const getTeamSkillRadar = async () => {
  const res = await API.get("/performance/team-skill-radar");
  return res.data;
};

export const getHeatmap = async () => {
  const res = await API.get("/performance/heatmap");
  return res.data;
};

export const getAllPerformers = async () => {
  const res = await API.get("/performance/all-performers");
  return res.data;
};