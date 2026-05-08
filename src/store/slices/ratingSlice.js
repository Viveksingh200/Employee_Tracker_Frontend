import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  getRatings,
  createRating,
  updateRating,
  deleteRating,
} from "../../services/ratingService"; 

const initialState = {
  items: [],
  loading: false,
  error: null,
};

export const fetchRatings = createAsyncThunk(
  "ratings/fetchRatings",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getRatings();
      return res?.data ?? res;
    } catch (err) {
      return rejectWithValue(err?.response?.data?.message || err.message);
    }
  }
);

// create
export const addRating = createAsyncThunk(
  "ratings/addRating",
  async (data, { rejectWithValue }) => {
    try {
      const res = await createRating(data);
      return res?.data ?? res;
    } catch (err) {
      return rejectWithValue(err?.response?.data?.message || err.message);
    }
  }
);

// update rating
export const editRating = createAsyncThunk(
  "ratings/editRating",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await updateRating(id, data);
      return res?.data ?? res;
    } catch (err) {
      return rejectWithValue(err?.response?.data?.message || err.message);
    }
  }
);

//Delete
export const removeRating = createAsyncThunk(
  "ratings/removeRating",
  async (id, { rejectWithValue }) => {
    try {
      await deleteRating(id);
      return id;
    } catch (err) {
      return rejectWithValue(err?.response?.data?.message || err.message);
    }
  }
);

const ratingSlice = createSlice({
  name: "ratings",
  initialState,
  reducers: {
    clearRatingError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // FETCH
      .addCase(fetchRatings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRatings.fulfilled, (state, action) => {
        state.loading = false;
        state.items = Array.isArray(action.payload) ? action.payload : [];
      })
      .addCase(fetchRatings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to fetch ratings";
      })

      // CREATE
      .addCase(addRating.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addRating.fulfilled, (state, action) => {
        state.loading = false;
        if (action.payload) state.items.unshift(action.payload);
      })
      .addCase(addRating.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to create rating";
      })

      // UPDATE
      .addCase(editRating.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(editRating.fulfilled, (state, action) => {
        state.loading = false;
        const updated = action.payload;
        if (!updated) return;

        const updatedId = updated._id || updated.id;
        const index = state.items.findIndex(
          (r) => (r._id || r.id) === updatedId
        );

        if (index !== -1) state.items[index] = updated;
      })
      .addCase(editRating.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to update rating";
      })

      // DELETE
      .addCase(removeRating.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(removeRating.fulfilled, (state, action) => {
        state.loading = false;
        const id = action.payload;
        state.items = state.items.filter(
          (r) => (r._id || r.id) !== id
        );
      })
      .addCase(removeRating.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to delete rating";
      });
  },
});

export const { clearRatingError } = ratingSlice.actions;
export default ratingSlice.reducer;
