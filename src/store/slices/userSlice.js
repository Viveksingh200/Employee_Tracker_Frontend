// redux/userSlice.js

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as userService from "@/services/userService";

/* ================================
   ASYNC THUNKS
================================ */

// Get Users
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, thunkAPI) => {
    try {
      return await userService.getUsers();
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch users"
      );
    }
  }
);

// Create User (Admin)
export const createUser = createAsyncThunk(
  "users/createUser",
  async (data, thunkAPI) => {
    try {
      return await userService.createUser(data);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to create user"
      );
    }
  }
);

// ✅ Update Own Profile (Settings)
export const updateProfile = createAsyncThunk(
  "users/updateProfile",
  async (data, thunkAPI) => {
    try {
      return await userService.updateProfile(data);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to update profile"
      );
    }
  }
);

// ✅ Admin Update User
export const updateUserByAdmin = createAsyncThunk(
  "users/updateUserByAdmin",
  async ({ id, data }, thunkAPI) => {
    try {
      return await userService.updateUserByAdmin(id, data);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to update user"
      );
    }
  }
);

// Delete User (Admin)
export const deleteUser = createAsyncThunk(
  "users/deleteUser",
  async (id, thunkAPI) => {
    try {
      await userService.deleteUser(id);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to delete user"
      );
    }
  }
);

/* ================================
   SLICE
================================ */

const userSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    loading: false,
    error: null,
  },
  reducers: {},

  extraReducers: (builder) => {
    builder

      /* ========= FETCH USERS ========= */
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;

        const data = action.payload;

        if (Array.isArray(data)) {
          state.users = data;
        } else if (data && typeof data === "object") {
          state.users = data.users || data.data || [];
        } else {
          state.users = [];
        }
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      /* ========= CREATE USER ========= */
      .addCase(createUser.fulfilled, (state, action) => {
        state.users.push(action.payload.user);
      })

      /* ========= UPDATE PROFILE (SELF) ========= */
      .addCase(updateProfile.fulfilled, (state, action) => {
        const updatedUser = action.payload.user;

        const index = state.users.findIndex(
          (user) => user.id === updatedUser.id
        );

        if (index !== -1) {
          state.users[index] = updatedUser;
        }
      })

      /* ========= ADMIN UPDATE USER ========= */
      .addCase(updateUserByAdmin.fulfilled, (state, action) => {
        const updatedUser = action.payload.user;

        const index = state.users.findIndex(
  (user) => user._id.toString() === updatedUser._id.toString()
);

        if (index !== -1) {
          state.users[index] = updatedUser;
        }
      })

      /* ========= DELETE USER ========= */
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter(
          (user) => user._id !== action.payload
        );
      });
  },
});

export default userSlice.reducer;

// selector
export const selectTotalUsers = (state) =>
  state.users.users.length;