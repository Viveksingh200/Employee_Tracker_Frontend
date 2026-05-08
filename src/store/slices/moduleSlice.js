import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  getModules,
  createModule,
  updateModule,
  deleteModule,
} from "../../services/moduleService"; 


const initialState = {
  items: [],
  loading: false,
  error: null,
};

// GET
export const fetchModules = createAsyncThunk(
  "modules/fetchModules",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getModules();
    
      return res?.data ?? res;
    } catch (err) {
      return rejectWithValue(err?.response?.data?.message || err.message);
    }
  }
);

export const reviewModuleThunk = createAsyncThunk(
  "modules/reviewModule",
  async ({ id, data }) => {
    return await service.reviewModule(id, data);
  }
);

// CREATE
export const addModule = createAsyncThunk(
  "modules/addModule",
  async (data, { rejectWithValue }) => {
    try {
      const res = await createModule(data);
      return res?.data ?? res;
    } catch (err) {
      return rejectWithValue(err?.response?.data?.message || err.message);
    }
  }
);

// UPDATE
export const editModule = createAsyncThunk(
  "modules/editModule",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await updateModule(id, data);
      return res?.data ?? res;
    } catch (err) {
      return rejectWithValue(err?.response?.data?.message || err.message);
    }
  }
);

// DELETE
export const removeModule = createAsyncThunk(
  "modules/removeModule",
  async (id, { rejectWithValue }) => {
    try {
      await deleteModule(id);
      return id;
    } catch (err) {
      return rejectWithValue(err?.response?.data?.message || err.message);
    }
  }
);

const moduleSlice = createSlice({
  name: "modules",
  initialState,
  reducers: {
    clearModuleError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchModules.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchModules.fulfilled, (state, action) => {
        state.loading = false;
        const data = action.payload;
        if (Array.isArray(data)) {
          state.items = data;
        } else if (data && typeof data === 'object') {
          state.items = data.modules || data.data || [];
        } else {
          state.items = [];
        }
      })
      .addCase(fetchModules.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch modules";
      })

      // create
      .addCase(addModule.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addModule.fulfilled, (state, action) => {
        state.loading = false;
        // if backend returns created module object
        if (action.payload) {
          // Ensure populated data for immediate display
          const populatedModule = {
            ...action.payload,
            project: typeof action.payload.project === 'object' ? action.payload.project : {
              _id: action.payload.project,
              name: 'Loading...' // Will be updated on refresh
            },
            assignedTo: typeof action.payload.assignedTo === 'object' ? action.payload.assignedTo : {
              _id: action.payload.assignedTo,
              name: 'Loading...' // Will be updated on refresh
            }
          };
          state.items.unshift(populatedModule);
        }
      })
      .addCase(addModule.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to create module";
      })

      // update
      .addCase(editModule.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editModule.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload;
        if (!updated?._id && !updated?.id) return;

        const updatedId = updated._id || updated.id;
        const index = state.items.findIndex(
          (m) => (m._id || m.id) === updatedId
        );
        if (index !== -1) state.items[index] = updated;
      })
      .addCase(editModule.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to update module";
      })

      // delete
      .addCase(removeModule.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeModule.fulfilled, (state, action) => {
        state.loading = false;
        const id = action.payload;
        state.items = state.items.filter((m) => (m._id || m.id) !== id);
      })
      .addCase(removeModule.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to delete module";
      });
  },
});

export const { clearModuleError } = moduleSlice.actions;
export default moduleSlice.reducer;

import { createSelector } from "@reduxjs/toolkit";

export const selectProjectLeaderboard = createSelector(
  (state) => state.projects.items,
  (state) => state.modules.items,
  (projects, modules) => {

    const leaderboard = projects.map((project) => {

      const projectModules = modules.filter((m) => {

        if (!m.project) return false; // 🚨 prevent crash

        const moduleProjectId =
          typeof m.project === "object"
            ? m.project._id
            : m.project;

        return moduleProjectId?.toString() === project._id?.toString();
      });

      const total = projectModules.length;

      const approved = projectModules.filter(
        (m) => m.status === "APPROVED"
      ).length;

      const percent = total === 0 ? 0 : Math.round((approved / total) * 100);

      return {
        title: project.name,
        percent,
      };
    });

    return leaderboard
      .sort((a, b) => b.percent - a.percent)
      .slice(0, 5);
  }
);

export const selectModuleCompletionByProject = createSelector(
  (state) => state.projects.items,
  (state) => state.modules.items,
  (projects, modules) => {

    return projects.map((project) => {

      const projectModules = modules.filter((m) => {

        if (!m.project) return false;

        const moduleProjectId =
          typeof m.project === "object"
            ? m.project._id
            : m.project;

        return moduleProjectId?.toString() === project._id?.toString();
      });

      const total = projectModules.length;

      const completed = projectModules.filter(
        (m) => m.status === "APPROVED"
      ).length;

      const percent =
        total === 0 ? 0 : Math.round((completed / total) * 100);

      return {
        title: project.name,
        percent,
      };
    });
  }
);

export const selectModulesGroupedByProject = createSelector(
  (state) => state.projects.items,
  (state) => state.modules.items,
  (projects, modules) => {

    return projects.map((project) => {

      const projectModules = modules.filter((m) => {

        if (!m.project) return false;

        const moduleProjectId =
          typeof m.project === "object"
            ? m.project._id
            : m.project;

        return moduleProjectId?.toString() === project._id?.toString();
      });

      return {
        projectName: project.name,
        modules: projectModules.map((m) => ({
          name: m.name,
          progress: m.progress || 0
        }))
      };
    });
  }
);

export const selectModuleStats = createSelector(
  (state) => state.modules.items,
  (modules) => {

    const active = modules.filter(m => m.status === "IN_PROGRESS").length;

    const completed = modules.filter(m => m.status === "COMPLETED").length;

    const overdue = modules.filter(
      m =>
        m.deadline &&
        new Date(m.deadline) < new Date() &&
        m.status !== "COMPLETED"
    ).length;

    return {
      activeModules: active,
      totalModules: modules.length,
      completedModules: completed,
      overdueModules: overdue
    };
  }
);