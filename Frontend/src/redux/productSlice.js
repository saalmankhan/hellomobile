import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
  name: "product",
  initialState: {
    allProduct: [],
  },
  reducers: {
    // actions
    setAllProducts: (state, action) => {
      state.allProduct = action.payload;
    },
    resetProducts: (state) => {
      state.allProduct = [];
    },
  },
});

export const { setAllProducts, resetProducts } = productSlice.actions;
export default productSlice.reducer;
