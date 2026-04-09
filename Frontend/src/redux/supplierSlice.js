import { createSlice } from "@reduxjs/toolkit";

const supplierSlice = createSlice({
  name: "supplier",
  initialState: {
    allSupplier: [],
  },
  reducers: {
    // actions
    setAllSuppliers: (state, action) => {
      state.allSupplier = action.payload;
    },
    resetSuppliers: (state) => {
      state.allSupplier = []; // reset
    },
  },
});

export const { setAllSuppliers, resetSuppliers } = supplierSlice.actions;
export default supplierSlice.reducer;
