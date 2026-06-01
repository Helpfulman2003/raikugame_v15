import { configureStore } from "@reduxjs/toolkit";
import boarReducer from "./boarSlice"

export const store = configureStore({
  reducer: {
    board: boarReducer
  }
});