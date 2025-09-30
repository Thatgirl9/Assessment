import { configureStore } from "@reduxjs/toolkit";
import studioSlice  from "./slice/studioSlice";

export const store = configureStore({
  reducer : {
    studio: studioSlice, 
  }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch