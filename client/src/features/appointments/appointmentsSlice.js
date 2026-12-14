
import { createSlice } from "@reduxjs/toolkit";

const appointmentsSlice = createSlice({
  name: "appointments",

  initialState: {
    items: [],
  },

  reducers: {
    setAppointments(state, action) {
      state.items = action.payload;
    },

    addAppointment(state, action) {
      state.items.push(action.payload);
    },
  },
});

// Export actions
export const {
  setAppointments,
  addAppointment,
} = appointmentsSlice.actions;

// Export reducer
export default appointmentsSlice.reducer;
