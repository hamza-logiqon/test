// src/store/index.js
import { configureStore } from '@reduxjs/toolkit';
import profileReducer from './slices/profileSlice';
import linksReducer from './slices/linkSlice';

export const store = configureStore({
  reducer: {
    profile: profileReducer,
     links: linksReducer,
  },
});

