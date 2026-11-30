import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {tmdbApi} from "../api/tmbd.ts";
import {mapDetailsToStore} from "../components/utils/utils.ts";
import type {MovieDetails} from "../types/detail.types.ts";

const initialState: MovieDetails = {
    isOpen: false,
    movieId: null,
    userRating: 0,
    comment: '',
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
        getUserFeedback: (state, action) => {
            state.movieId = action.payload;
            const feedback = localStorage.getItem(`${state.movieId}`);
            const {rating, comment} = JSON.parse(feedback || '{}');
            state.userRating = rating ? Number(rating) : 0;
            state.comment = comment ? comment : '';
        },
        setUserFeedback: (state, action) => {
            if ('rating' in action.payload) {
                state.userRating = action.payload.rating;
            }
            if ('comment' in action.payload) {
                state.comment = action.payload.comment ? action.payload.comment : '';
            }
        }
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
    getUserFeedback,
    setUserFeedback,
} = detailsSlice.actions;
export default detailsSlice.reducer;
