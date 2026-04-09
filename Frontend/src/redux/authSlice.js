import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    allUser: [],
    loading: false,
  },
  reducers: {
    // actions
    setUser: (state, action) => {
      state.user = action.payload;
    },
    setAlluser: (state, action) => {
      state.allUser = action.payload;
    },
    resetAllUser: (state) => {
      state.allUser = [];
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const { setUser, setAlluser, resetAllUser, setLoading } =
  authSlice.actions;
export default authSlice.reducer;
