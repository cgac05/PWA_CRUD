import { configureStore } from '@reduxjs/toolkit';
import institutesReducer from './slices/institutesSlice';

export const store = configureStore({
    reducer: {
        institutes: institutesReducer,
    },
});
