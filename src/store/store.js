import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import userReducer from "./slices/userSlice";

import projectReducer from "./slices/projectSlice";
import testingReducer from "@/store/slices/testingSlice";
import moduleReducer from "./slices/moduleSlice";
import taskReducer from "./slices/taskSlice";
import worklogReducer from "./slices/worklogSlice";
import approvalReducer from "./slices/approvalSlice";
import reportReducer from "./slices/reportSlice";
import ratingReducer from "./slices/ratingSlice";
import performanceReducer from "./slices/performanceSlice";
import modalReducer from "./slices/modalSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: userReducer,
    worklogs: worklogReducer,
    projects: projectReducer,
    testing: testingReducer,
    modules: moduleReducer,
    tasks: taskReducer,
    approvals: approvalReducer,
    reports: reportReducer,
    ratings: ratingReducer,
    performance: performanceReducer,
    modal: modalReducer,
  },
});