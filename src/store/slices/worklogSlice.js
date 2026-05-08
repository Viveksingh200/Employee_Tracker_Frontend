import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as worklogService from "@/services/worklogService";

/* =====================================================
   Async Thunks
===================================================== */

// GET ALL
export const fetchWorklogs = createAsyncThunk(
  "worklogs/fetchAll",
  async (_, thunkAPI) => {
    try {
      return await worklogService.getWorklogs();
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch worklogs"
      );
    }
  }
);

// CREATE
export const createWorklog = createAsyncThunk(
  "worklogs/create",
  async (formData, thunkAPI) => {
    try {
      return await worklogService.createWorklog(formData);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Worklog creation failed"
      );
    }
  }
);

// UPDATE
export const updateWorklog = createAsyncThunk(
  "worklogs/update",
  async ({ id, data }, thunkAPI) => {
    try {
      return await worklogService.updateWorklog(id, data);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Update failed"
      );
    }
  }
);

// DELETE
export const deleteWorklog = createAsyncThunk(
  "worklogs/delete",
  async (id, thunkAPI) => {
    try {
      await worklogService.deleteWorklog(id);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Delete failed"
      );
    }
  }
);

/* =====================================================
   Slice
===================================================== */

const worklogsSlice = createSlice({
  name: "worklogs",
  initialState: {
    logs: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearWorklogError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder

      // ================= FETCH =================
      .addCase(fetchWorklogs.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchWorklogs.fulfilled, (state, action) => {
        state.loading = false;
        const data = action.payload;
        if (Array.isArray(data)) {
          state.logs = data;
        } else if (data && typeof data === 'object') {
          state.logs = data.logs || data.data || [];
        } else {
          state.logs = [];
        }
      })
      .addCase(fetchWorklogs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ================= CREATE =================
      .addCase(createWorklog.pending, (state) => {
        state.loading = true;
      })
      .addCase(createWorklog.fulfilled, (state, action) => {
        state.loading = false;
        state.logs.unshift(action.payload);
      })
      .addCase(createWorklog.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // ================= UPDATE =================
      .addCase(updateWorklog.fulfilled, (state, action) => {
        const index = state.logs.findIndex(
          (log) => log._id === action.payload._id
        );
        if (index !== -1) {
          state.logs[index] = action.payload;
        }
      })

      // ================= DELETE =================
      .addCase(deleteWorklog.fulfilled, (state, action) => {
        state.logs = state.logs.filter(
          (log) => log._id !== action.payload
        );
      });
  },
});

export const { clearWorklogError } = worklogsSlice.actions;
export default worklogsSlice.reducer;

import { createSelector } from "@reduxjs/toolkit";

export const selectTodayWorklogs = createSelector(
  (state) => state.worklogs.logs,
  (logs) => {
    const today = new Date().toISOString().split("T")[0];

    return logs.filter((log) =>
      log.createdAt?.startsWith(today)
    ).length;
  }
);

export const selectWeeklyWorklogIntensity = createSelector(
  (state) => state.worklogs.logs,
  (logs) => {
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    // Last 7 days base structure
    const result = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));

      return {
        day: days[date.getDay()],
        date: date.toISOString().split("T")[0],
        value: 0,
      };
    });

    logs.forEach((log) => {
      const logDate = log.createdAt?.split("T")[0];

      const match = result.find((d) => d.date === logDate);
      if (match) {
        match.value += 1;
      }
    });

    return result.map(({ day, value }) => ({ day, value }));
  }
);