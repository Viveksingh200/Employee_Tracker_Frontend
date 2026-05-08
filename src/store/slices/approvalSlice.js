import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as service from "@/services/approvalService";

/* =======================
   THUNKS (UNCHANGED)
======================= */

export const fetchApprovals = createAsyncThunk(
  "approvals/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return await service.getPendingApprovals();
    } catch (err) {
      console.error("FETCH APPROVAL ERROR:", err);
      return rejectWithValue(err.response?.data || "Fetch failed");
    }
  }
);

export const approveApproval = createAsyncThunk(
  "approvals/approve",
  async (id, { rejectWithValue }) => {
    try {
      return await service.approveItem(id);
    } catch (err) {
      return rejectWithValue(err.response?.data || "Approve failed");
    }
  }
);

export const rejectApproval = createAsyncThunk(
  "approvals/reject",
  async (id, { rejectWithValue }) => {
    try {
      return await service.rejectItem(id);
    } catch (err) {
      return rejectWithValue(err.response?.data || "Reject failed");
    }
  }
);

/* =======================
   SLICE (EXTENDED)
======================= */

const slice = createSlice({
  name: "approvals",
  initialState: {
    items: [],
    filteredItems: [],      // ➕ NEW
    loading: false,
    error: null,

    search: "",             // ➕ NEW
    status: "ALL",          // ➕ NEW
  },

  reducers: {

    /* ➕ NEW */
    setSearch(state, action) {
      state.search = action.payload;
      state.filteredItems = applyFilters(
        state.items,
        state.search,
        state.status
      );
    },

    /* ➕ NEW */
    setStatus(state, action) {
      state.status = action.payload;
      state.filteredItems = applyFilters(
        state.items,
        state.search,
        state.status
      );
    },
  },

  extraReducers: (builder) => {
    builder

      /* FETCH */
      .addCase(fetchApprovals.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchApprovals.fulfilled, (state, action) => {
        state.loading = false;
        const data = action.payload;
        let items = [];
        if (Array.isArray(data)) {
          items = data;
        } else if (data && typeof data === 'object') {
          items = data.approvals || data.data || [];
        }
        
        state.items = items;
        // ➕ ALSO SET FILTERED
        state.filteredItems = items;
      })
      .addCase(fetchApprovals.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      /* APPROVE */
      .addCase(approveApproval.fulfilled, (state, action) => {
        const id = action.meta.arg;
        state.items = state.items.filter(item => item.id !== id);
        state.filteredItems = state.filteredItems.filter(item => item.id !== id);
      })

      /* REJECT */
      .addCase(rejectApproval.fulfilled, (state, action) => {
        const id = action.meta.arg;
        state.items = state.items.filter(item => item.id !== id);
        state.filteredItems = state.filteredItems.filter(item => item.id !== id);
      });
  },
});

/* =======================
   FILTER FUNCTION
======================= */

function applyFilters(items, search, status) {
  return items.filter((item) => {
    const matchesSearch = item.name
      ?.toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      status === "ALL" ? true : item.status === status;

    return matchesSearch && matchesStatus;
  });
}

/* EXPORT NEW ACTIONS */
export const { setSearch, setStatus } = slice.actions;

export default slice.reducer;
