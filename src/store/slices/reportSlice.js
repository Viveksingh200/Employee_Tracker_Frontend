import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as reportService from "@/services/reportService.js"



export const fetchWeeklyReport = createAsyncThunk(

  "report/fetchWeeklyReport",

  async (data, thunkAPI) => {

    try {

      const response = await reportService.getWeeklyReport(data);

      return response;

    } catch (error) {

      const message =
        error.response?.data?.message ||
        error.message ||
        "Failed to fetch weekly report";

      return thunkAPI.rejectWithValue(message);

    }

  }

);



const initialState = {

  weeklyReport: null,

  loading: false,

  success: false,

  error: false,

  message: "",

};



const reportSlice = createSlice({

  name: "report",

  initialState,

  reducers: {

    // Reset State
    resetReport: (state) => {

      state.weeklyReport = null;

      state.loading = false;

      state.success = false;

      state.error = false;

      state.message = "";

    },

  },


  extraReducers: (builder) => {

    builder


      // Pending
      .addCase(fetchWeeklyReport.pending, (state) => {

        state.loading = true;

        state.success = false;

        state.error = false;

        state.message = "";

      })


      // Success
      .addCase(fetchWeeklyReport.fulfilled, (state, action) => {

        state.loading = false;

        state.success = true;

        state.error = false;

        state.weeklyReport = action.payload;

      })


      // Failed
      .addCase(fetchWeeklyReport.rejected, (state, action) => {

        state.loading = false;

        state.success = false;

        state.error = true;

        state.message = action.payload;

        state.weeklyReport = null;

      });

  },

});


export const { resetReport } = reportSlice.actions;

export default reportSlice.reducer;
