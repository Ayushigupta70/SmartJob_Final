// src/redux/store.js
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/candidate/loginslice.js";
import employAuthReducer from "../features/employ/employAuthSlice.js"
import jobSlice from "../features/jobs/JobSlice.js";

const store = configureStore({
  reducer: {
    auth: authReducer,
    employAuth: employAuthReducer,
    jobs: jobSlice


    // You can add more slices here in the future
    // example: jobs: jobsReducer
  },
  // Optional: Add middleware if needed
  //   middleware: (getDefaultMiddleware) =>
  //     getDefaultMiddleware({
  //       serializableCheck: false, // Required for FormData & file uploads
  //     }),
});

export default store;
