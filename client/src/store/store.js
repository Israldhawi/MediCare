
import { configureStore } from "@reduxjs/toolkit";
import appointmentsReducer from "../features/appointments/appointmentsSlice";

// Configure Redux store
export const store = configureStore({
  reducer: {
    appointments: appointmentsReducer,
  },
});
