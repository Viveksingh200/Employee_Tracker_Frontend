import { loginUser, logoutUser } from "@/services/authService";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const login = createAsyncThunk(
  "auth/login",
  async (data) => {
    return await loginUser(data);
  }
);

export const logout = createAsyncThunk(
  "auth/logout",
  async () => {
    await logoutUser();
  }
);

const storedUser =
  typeof window !== "undefined"
    ? JSON.parse(localStorage.getItem("user"))
    : null;

const authSlice = createSlice({
  name: "auth",

  initialState: {
    user: storedUser,
    loading: false,
    error: null,
  },

  reducers: {
    // ✅ ADD THIS
    setUser: (state, action) => {
      state.user = action.payload;

      // save updated user
      localStorage.setItem(
        "user",
        JSON.stringify(action.payload)
      );
    },
  },

  extraReducers: (builder) => {
    builder

      .addCase(login.pending, (state) => {
        state.loading = true;
      })

      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;

        state.user = action.payload.user;

        // ✅ save login user
        localStorage.setItem(
          "user",
          JSON.stringify(action.payload.user)
        );
      })

      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(logout.fulfilled, (state) => {
        state.user = null;

        localStorage.removeItem("user");
      });
  },
});

// ✅ EXPORT THIS
export const { setUser } = authSlice.actions;

export default authSlice.reducer;