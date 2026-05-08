import {
  createSlice,
  createAsyncThunk,
  createSelector,
} from "@reduxjs/toolkit";
import * as service from "@/services/performanceService";

/* ================================
   ASYNC THUNKS
================================ */

export const fetchPerformanceStats = createAsyncThunk(
  "performance/fetchStats",
  service.getPerformanceStats,
);

export const fetchModuleTrend = createAsyncThunk(
  "performance/fetchModuleTrend",
  service.getModuleTrend,
);

export const fetchProjectLeaderboard = createAsyncThunk(
  "performance/fetchProjectLeaderboard",
  service.getProjectLeaderboard,
);

export const fetchTopPerformers = createAsyncThunk(
  "performance/fetchTopPerformers",
  async (_, { rejectWithValue }) => {
    try {
      const res = await service.getTopPerformers();
      return res;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
);

// ✅ NEW: TEAM RADAR
export const fetchTeamSkillRadar = createAsyncThunk(
  "performance/fetchTeamSkillRadar",
  service.getTeamSkillRadar,
);

export const fetchHeatmap = createAsyncThunk(
  "performance/fetchHeatmap",
  service.getHeatmap,
);

export const fetchAllPerformers = createAsyncThunk(
  "performance/fetchAllPerformers",
  service.getAllPerformers,
);

/* ================================
   SLICE
================================ */

const performanceSlice = createSlice({
  name: "performance",

  initialState: {
    stats: null,
    moduleTrend: [],
    leaderboard: [],
    performers: [],
    teamRadar: [],
    heatmap: [],
    topPerformers: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      /* ================= STATS ================= */

      .addCase(fetchPerformanceStats.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPerformanceStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload;
      })
      .addCase(fetchPerformanceStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      /* ================= TREND ================= */

      .addCase(fetchModuleTrend.fulfilled, (state, action) => {
        state.moduleTrend = action.payload;
      })

      /* ================= LEADERBOARD ================= */

      .addCase(fetchProjectLeaderboard.fulfilled, (state, action) => {
        state.leaderboard = action.payload;
      })

      /* ================= PERFORMERS ================= */

      .addCase(fetchTopPerformers.fulfilled, (state, action) => {
        state.topPerformers = action.payload;
      })

      .addCase(fetchAllPerformers.fulfilled, (state, action) => {
        state.performers = action.payload;
      })

      /* ================= TEAM RADAR ================= */

      .addCase(fetchTeamSkillRadar.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTeamSkillRadar.fulfilled, (state, action) => {
        state.loading = false;
        state.teamRadar = action.payload;
      })
      .addCase(fetchTeamSkillRadar.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchHeatmap.fulfilled, (state, action) => {
        state.heatmap = action.payload;
      });
  },
});

/* ================================
   SELECTORS
================================ */

export const selectModuleTrendChart = createSelector(
  (state) => state.performance.moduleTrend,
  (trend) =>
    trend.map((t) => ({
      date: t.date,
      modules: t.modules,
    })),
);

export const selectTopPerformers = createSelector(
  (state) => state.performance.performers,
  (performers) =>
    performers.map((p) => ({
      name: p.employee?.name || "Unknown",
      score: p.points10 || 0,
      modules: p.module ? 1 : 0,
      role: p.employee?.role || "Developer",
    })),
);

export const selectPerformanceLeaderboard = createSelector(
  (state) => state.performance.leaderboard,
  (projects) =>
    projects.map((p) => ({
      title: p.name,
      percent: Math.round(p.score * 10),
    })),
);

// ✅ TEAM RADAR SELECTOR
export const selectTeamRadar = createSelector(
  (state) => state.performance.teamRadar,
  (data) =>
    data.map((d) => ({
      skill: d.skill,
      score: d.score,
    })),
);

export default performanceSlice.reducer;
