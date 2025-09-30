import { createSlice } from "@reduxjs/toolkit";
import type { BookingPayload, StudioSpace } from "../../components/type";

const initialState: {
  loading?: boolean;
  studio: StudioSpace[];
  booking: BookingPayload[];
} = {
  loading: false,
  studio: [],
  booking: [],
};

console.log(initialState, "Initial State");

export const studioSlice = createSlice({
  name: "studio Slice",
  initialState,
  reducers: {
    startLoading: (state) => {
      state.loading = true;
    },

    loadStudioSpaces: (state, action) => {
      return {
        ...state,
        studio: action.payload,
        loading: false,
      };
    },

    bookStudio: (state, action) => {
      return {
        ...state,
        loading: false,
        booking: action.payload,
      };
    },
  },
});

export const { startLoading, loadStudioSpaces, bookStudio } =
  studioSlice.actions;
export default studioSlice.reducer;
