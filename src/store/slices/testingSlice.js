import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  getTestingDashboardApi,
  getTestingProjectsApi,
  validatePhaseApi,
  markPhaseCompletedApi,
  getBugsApi,
  createBugApi,
  updateBugStatusApi,
  getLeaderboardApi,
} from "@/services/testingService";

const extractProjectFromPayload = (payload) => {
  if (!payload) return null;
  if (payload?.project) return payload.project;
  if (payload?._id) return payload;
  if (payload?.data?._id) return payload.data;
  return null;
};

const extractBugFromPayload = (payload) => {
  if (!payload) return null;
  if (payload?.bug) return payload.bug;
  if (payload?._id) return payload;
  if (payload?.data?._id) return payload.data;
  return null;
};

const rebuildDashboardFromProjects = (projects = []) => {
  const totalProjects = projects.length;

  const testingCompleted = projects.filter((p) => p.progress === 100).length;

  const pendingTesting = projects.filter((p) => p.progress === 0).length;

  const inProgress = projects.filter(
    (p) => p.progress > 0 && p.progress < 100
  ).length;

  return {
    totalProjects,
    testingCompleted,
    pendingTesting,
    inProgress,
    projects,
  };
};

// -------------------- THUNKS --------------------

// Dashboard
export const fetchTestingDashboard = createAsyncThunk(
  "testing/fetchDashboard",
  async (_, { rejectWithValue }) => {
    try {
      return await getTestingDashboardApi();
    } catch (err) {
      return rejectWithValue(
        err?.response?.data?.message || "Failed to load dashboard"
      );
    }
  }
);

// Projects
export const fetchTestingProjects = createAsyncThunk(
  "testing/fetchProjects",
  async (_, { rejectWithValue }) => {
    try {
      return await getTestingProjectsApi();
    } catch (err) {
      return rejectWithValue(
        err?.response?.data?.message || "Failed to load projects"
      );
    }
  }
);

export const validateTestingPhase = createAsyncThunk(
  "testing/validatePhase",
  async (payload, { rejectWithValue }) => {
    try {
      return await validatePhaseApi(payload);
    } catch (err) {
      return rejectWithValue(
        err?.response?.data?.message || "Failed to validate phase"
      );
    }
  }
);

export const completeTestingPhase = createAsyncThunk(
  "testing/completePhase",
  async (payload, { rejectWithValue }) => {
    try {
      return await markPhaseCompletedApi(payload);
    } catch (err) {
      return rejectWithValue(
        err?.response?.data?.message || "Failed to complete phase"
      );
    }
  }
);

// Bugs
export const fetchTestingBugs = createAsyncThunk(
  "testing/fetchBugs",
  async (_, { rejectWithValue }) => {
    try {
      return await getBugsApi();
    } catch (err) {
      return rejectWithValue(
        err?.response?.data?.message || "Failed to load bugs"
      );
    }
  }
);

export const createTestingBug = createAsyncThunk(
  "testing/createBug",
  async (payload, { rejectWithValue }) => {
    try {
      return await createBugApi(payload);
    } catch (err) {
      return rejectWithValue(
        err?.response?.data?.message || "Failed to create bug"
      );
    }
  }
);

export const updateTestingBugStatus = createAsyncThunk(
  "testing/updateBugStatus",
  async ({ bugId, status }, { rejectWithValue }) => {
    try {
      return await updateBugStatusApi({ bugId, status });
    } catch (err) {
      return rejectWithValue(
        err?.response?.data?.message || "Failed to update bug"
      );
    }
  }
);

// Leaderboard
export const fetchTestingLeaderboard = createAsyncThunk(
  "testing/fetchLeaderboard",
  async (_, { rejectWithValue }) => {
    try {
      return await getLeaderboardApi();
    } catch (err) {
      return rejectWithValue(
        err?.response?.data?.message || "Failed to load leaderboard"
      );
    }
  }
);

// -------------------- INITIAL STATE --------------------

const initialState = {
  dashboard: {
    totalProjects: 0,
    testingCompleted: 0,
    pendingTesting: 0,
    inProgress: 0,
    projects: [],
  },
  projects: [],
  bugs: [],
  leaderboard: [],
  loading: {
    dashboard: false,
    projects: false,
    bugs: false,
    leaderboard: false,
    phaseAction: false,
    bugAction: false,
  },
  error: null,
};

// -------------------- SLICE --------------------

const testingSlice = createSlice({
  name: "testing",
  initialState,
  reducers: {
    clearTestingError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Dashboard
    builder
      .addCase(fetchTestingDashboard.pending, (state) => {
        state.loading.dashboard = true;
        state.error = null;
      })
      .addCase(fetchTestingDashboard.fulfilled, (state, action) => {
        state.loading.dashboard = false;
        state.dashboard = {
          totalProjects: action.payload?.totalProjects || 0,
          testingCompleted: action.payload?.testingCompleted || 0,
          pendingTesting: action.payload?.pendingTesting || 0,
          inProgress: action.payload?.inProgress || 0,
          projects: action.payload?.projects || [],
        };
        state.projects = action.payload?.projects || [];
      })
      .addCase(fetchTestingDashboard.rejected, (state, action) => {
        state.loading.dashboard = false;
        state.error = action.payload || "Dashboard error";
      });

    // Projects
    builder
      .addCase(fetchTestingProjects.pending, (state) => {
        state.loading.projects = true;
        state.error = null;
      })
      .addCase(fetchTestingProjects.fulfilled, (state, action) => {
        state.loading.projects = false;
        state.projects = action.payload || [];
        state.dashboard = rebuildDashboardFromProjects(state.projects);
      })
      .addCase(fetchTestingProjects.rejected, (state, action) => {
        state.loading.projects = false;
        state.error = action.payload || "Projects error";
      });

    // Validate phase
    builder
      .addCase(validateTestingPhase.pending, (state) => {
        state.loading.phaseAction = true;
        state.error = null;
      })
      .addCase(validateTestingPhase.fulfilled, (state, action) => {
        state.loading.phaseAction = false;

        const updated = extractProjectFromPayload(action.payload);

        if (updated?._id) {
          state.projects = state.projects.map((p) =>
            p._id === updated._id ? updated : p
          );
          state.dashboard = rebuildDashboardFromProjects(state.projects);
        }
      })
      .addCase(validateTestingPhase.rejected, (state, action) => {
        state.loading.phaseAction = false;
        state.error = action.payload || "Validate error";
      });

    // Complete phase
    builder
      .addCase(completeTestingPhase.pending, (state) => {
        state.loading.phaseAction = true;
        state.error = null;
      })
      .addCase(completeTestingPhase.fulfilled, (state, action) => {
        state.loading.phaseAction = false;

        const updated = extractProjectFromPayload(action.payload);

        if (updated?._id) {
          state.projects = state.projects.map((p) =>
            p._id === updated._id ? updated : p
          );
          state.dashboard = rebuildDashboardFromProjects(state.projects);
        }
      })
      .addCase(completeTestingPhase.rejected, (state, action) => {
        state.loading.phaseAction = false;
        state.error = action.payload || "Complete error";
      });

    // Bugs list
    builder
      .addCase(fetchTestingBugs.pending, (state) => {
        state.loading.bugs = true;
        state.error = null;
      })
      .addCase(fetchTestingBugs.fulfilled, (state, action) => {
        state.loading.bugs = false;
        state.bugs = action.payload?.bugs || action.payload || [];
      })
      .addCase(fetchTestingBugs.rejected, (state, action) => {
        state.loading.bugs = false;
        state.error = action.payload || "Bugs error";
      });

    // Create bug
    builder
      .addCase(createTestingBug.pending, (state) => {
        state.loading.bugAction = true;
        state.error = null;
      })
      .addCase(createTestingBug.fulfilled, (state, action) => {
        state.loading.bugAction = false;

        const bug = extractBugFromPayload(action.payload);
        const project = extractProjectFromPayload(action.payload);

        if (bug) {
          state.bugs = [bug, ...state.bugs];
        }

        if (project?._id) {
          state.projects = state.projects.map((p) =>
            p._id === project._id ? project : p
          );
          state.dashboard = rebuildDashboardFromProjects(state.projects);
        }
      })
      .addCase(createTestingBug.rejected, (state, action) => {
        state.loading.bugAction = false;
        state.error = action.payload || "Create bug error";
      });

    // Update bug status
    builder
      .addCase(updateTestingBugStatus.pending, (state) => {
        state.loading.bugAction = true;
        state.error = null;
      })
      .addCase(updateTestingBugStatus.fulfilled, (state, action) => {
        state.loading.bugAction = false;

        const updated = extractBugFromPayload(action.payload);

        if (updated?._id) {
          state.bugs = state.bugs.map((b) =>
            b._id === updated._id ? updated : b
          );
        }
      })
      .addCase(updateTestingBugStatus.rejected, (state, action) => {
        state.loading.bugAction = false;
        state.error = action.payload || "Update bug error";
      });

    // Leaderboard
    builder
      .addCase(fetchTestingLeaderboard.pending, (state) => {
        state.loading.leaderboard = true;
        state.error = null;
      })
      .addCase(fetchTestingLeaderboard.fulfilled, (state, action) => {
        state.loading.leaderboard = false;
        state.leaderboard =
          action.payload?.leaderboard || action.payload || [];
      })
      .addCase(fetchTestingLeaderboard.rejected, (state, action) => {
        state.loading.leaderboard = false;
        state.error = action.payload || "Leaderboard error";
      });
  },
});

export const { clearTestingError } = testingSlice.actions;
export default testingSlice.reducer;