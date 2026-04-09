import { createSlice } from "@reduxjs/toolkit";

const categorySlice = createSlice({
  name: "category",
  initialState: {
    allCategories: [],
  },
  reducers: {
    // actions
    setAllCategories: (state, action) => {
      state.allCategories = action.payload;
    },
    resetCategories: (state) => {
      state.allCategories = [];
    },
  },
});

export const { setAllCategories, resetCategories } = categorySlice.actions;
export default categorySlice.reducer;
