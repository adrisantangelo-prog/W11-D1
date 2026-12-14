import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [], // array di oggetti job
};

const favouritesSlice = createSlice({
  name: "favourites",
  initialState,
  reducers: {
    addToFavourites: (state, action) => {
      // evito duplicati
      const exists = state.list.some((job) => job._id === action.payload._id);
      if (!exists) state.list.push(action.payload);
    },
    removeFromFavourites: (state, action) => {
      // payload = _id del job
      state.list = state.list.filter((job) => job._id !== action.payload);
    },
  },
});

export const { addToFavourites, removeFromFavourites } = favouritesSlice.actions;
export default favouritesSlice.reducer;