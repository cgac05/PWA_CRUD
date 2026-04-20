import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    data: [],
    loading: false,
    error: null,
};

export const institutesSlice = createSlice({
    name: 'institutes',
    initialState,
    reducers: {
        fetchInstitutesStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchInstitutesSuccess: (state, action) => {
            state.loading = false;
            state.data = action.payload;
        },
        fetchInstitutesFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { fetchInstitutesStart, fetchInstitutesSuccess, fetchInstitutesFailure } = institutesSlice.actions;

export default institutesSlice.reducer;
