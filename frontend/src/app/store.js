import { configureStore } from "@reduxjs/toolkit";

import { setupListeners } from "@reduxjs/toolkit/query";

import counterReducer from "../features/counter/counterSlice";

import cartReducer from "../features/cart/cartSlice";

import productsReducer from "../features/products/productsSlice";

import { productsApi } from "../api/productsApi";

export const store = configureStore({
  reducer: {
    counter: counterReducer,

    cart: cartReducer,

    products: productsReducer,

    [productsApi.reducerPath]: productsApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(productsApi.middleware),
});

setupListeners(store.dispatch);
