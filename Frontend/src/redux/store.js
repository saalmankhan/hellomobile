import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authSlice from "../redux/authSlice";
import categorySlice from "../redux/categorySlice";
import supplierSlice from "../redux/supplierSlice"
import productSlice from"../redux/productSlice"
import orderSlice from"../redux/orderSlice"
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";

import storage from "redux-persist/lib/storage";

// persist config
const persistConfig = {
  key: "root",
  version: 1,
  storage,
};

// combine reducers
const rootReducer = combineReducers({
  auth: authSlice,
  category: categorySlice,
  supplier: supplierSlice,
  product: productSlice,
  order: orderSlice
});

// 🔥 VERY IMPORTANT STEP
const persistedReducer = persistReducer(persistConfig, rootReducer);

// store
export const store = configureStore({
  reducer: persistedReducer, // ✅ correct
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          FLUSH,
          REHYDRATE,
          PAUSE,
          PERSIST,
          PURGE,
          REGISTER,
        ],
      },
    }),
});

export const persistor = persistStore(store);
