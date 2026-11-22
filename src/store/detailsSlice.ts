import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {tmdbApi} from "../api/tmbd.ts";
import {mapDetailsToStore} from "../components/utils/utils.ts";
import type {MovieDetails} from "../types/detail.types.ts";

const initialState: MovieDetails = {
    isOpen: false,
    movieId: null,
    details: null,
}

export const fetchMovieDetails = createAsyncThunk(
    'details/fetchMovieDetails',
    async (_, {getState}) => {
        const store = getState() as { details: MovieDetails };
        const movieId = store.details.movieId;

        const response = await tmdbApi.get(`/movie/${movieId}`);
        return mapDetailsToStore(response.data);
    });

const detailsSlice = createSlice({
    name: 'details',
    initialState,
    reducers: {
        setIsOpen: (state, action) => {
            state.isOpen = action.payload;
        },
        setMovieId: (state, action) => {
            state.movieId = action.payload;
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchMovieDetails.fulfilled, (state, action) => {
                state.details = action.payload;
            })
    }
})

export const {
    setIsOpen,
    setMovieId,
} = detailsSlice.actions;
export default detailsSlice.reducer;
