import { createSlice } from "@reduxjs/toolkit";

const orderSlice = createSlice({
  name: "order",
  initialState: {
    allOrders: [],
  },
  reducers: {
    // actions
    setAllOrders: (state, action) => {
      state.allOrders = action.payload;
    },
    resetOrders: (state) => {
      state.allOrders = [];
    },
  },
});

export const { setAllOrders, resetOrders } = orderSlice.actions;
export default orderSlice.reducer;
