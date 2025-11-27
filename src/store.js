import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './features/products/itemsSlice';

const store = configureStore({
  reducer: {
    products: productsReducer,
  },
});

export default store;