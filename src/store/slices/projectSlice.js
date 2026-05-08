import {
  createSlice,
  createAsyncThunk,
  createSelector,
} from "@reduxjs/toolkit";
import * as service from "@/services/projectService";

/* ================================
   ASYNC THUNKS
================================ */

export const fetchProjects = createAsyncThunk(
  "projects/fetch",
  service.getProjects,
);

export const createProject = createAsyncThunk(
  "projects/create",
  service.createProjects,
);

export const updateProject = createAsyncThunk(
  "projects/update",
  ({ id, data }) => service.updateProjects(id, data),
);

export const changeProjectStatus = createAsyncThunk(
  "projects/changeStatus",
  async ({ id, status }) => {
    return await service.updateProjectStatus(id, status);
  },
);

export const deleteProject = createAsyncThunk(
  "projects/delete",
  service.deleteProject,
);

/* ================================
   SLICE
================================ */

const slice = createSlice({
  name: "projects",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      /* FETCH */
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false;
        // Handle both array and object responses
        const data = action.payload;
        if (Array.isArray(data)) {
          state.items = data;
        } else if (data && typeof data === 'object') {
          state.items = data.projects || data.data || [];
        } else {
          state.items = [];
        }
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      /* CREATE */
      .addCase(createProject.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })

      /* UPDATE */
      .addCase(updateProject.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (item) => item._id === action.payload._id,
        );

        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })

      .addCase(changeProjectStatus.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (p) => p._id === action.payload._id,
        );

        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })

      /* DELETE */
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (item) => item._id !== action.meta.arg,
        );
      });
  },
});

export default slice.reducer;

/* ================================
   SELECTOR (Professional Way)
================================ */

export const selectProjectStats = createSelector(
  (state) => state.projects.items,
  (projectsData) => {
    const projects = Array.isArray(projectsData) ? projectsData : [];
    const normalized = projects.map((p) => ({
      ...p,
      status: p.status === "ACTIVE" ? "IN_PROGRESS" : p.status,
    }));

    return {
      inProgress: normalized.filter((p) => p.status === "IN_PROGRESS").length,

      approvals: projects.filter((p) => p.status === "TESTING_COMPLETED")
        .length,
    };
  },
);

export const selectProjectStatusDistribution = createSelector(
  (state) => state.projects.items,
  (projects) => {
    const counts = {
      APPROVED: 0,
      IN_PROGRESS: 0,
      UNDER_TESTING: 0,
      TESTING_COMPLETED: 0,
      PENDING: 0,
    };

    projects.forEach((project) => {
      if (counts[project.status] !== undefined) {
        counts[project.status] += 1;
      }
    });

    return [
      { name: "Approved", value: counts.APPROVED },
      { name: "In Progress", value: counts.IN_PROGRESS },
      { name: "Testing", value: counts.UNDER_TESTING },
      { name: "Pending Approval", value: counts.TESTING_COMPLETED },
      { name: "Pending", value: counts.PENDING },
    ];
  },
);

export const selectProjectDashboardStats = createSelector(
  (state) => state.projects.items,
  (projects) => {
    const active = projects.filter((p) => p.status === "IN_PROGRESS").length;

    const atRisk = projects.filter((p) => p.status === "UNDER_TESTING").length;

    const paused = projects.filter((p) => p.status === "PENDING").length;

    return {
      activeProjects: active,
      totalProjects: projects.length,
      atRisk,
      paused,
    };
  },
);

export const selectProjectsWaitingApproval = createSelector(
  (state) => state.projects.items,
  (projects) => {
    return projects.filter((p) => p.status === "TESTING_COMPLETED");
  }
);

export const selectProjectDeliveryOverview = createSelector(
  (state) => state.projects.items,
  (projects) => {

    return projects.slice(0, 5).map((p) => {

      let progress = 10;

      if (p.status === "IN_PROGRESS") progress = 40;
      if (p.status === "UNDER_TESTING") progress = 70;
      if (p.status === "COMPLETED") progress = 90;
      if (p.status === "APPROVED") progress = 100;

      return {
        id: p._id,
        title: p.name,
        subtitle: p.status.replace("_", " "),
        progress,
        badgeText: p.priority,
        badgeTone:
          p.priority === "HIGH"
            ? "red"
            : p.priority === "MEDIUM"
            ? "amber"
            : "gray",
      };
    });

  }
);