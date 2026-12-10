import {createSlice} from "@reduxjs/toolkit";
import {tmdbApi} from "../api/tmbd.ts";
import {getFeedbackKey, mapDetailsToStore} from "../components/utils/utils.ts";
import type {MovieDetails} from "../types/detail.types.ts";
import {DEFAULT_ERROR_MESSAGE} from "../constants/constants.ts";
import {createAppAsyncThunk} from "./hooks.ts";

const initialState: MovieDetails = {
    isOpen: false,
    movieId: null,
    userRating: 0,
    comment: '',
    details: null,
    loading: false,
    error: null,
}

export const fetchMovieDetails = createAppAsyncThunk(
    'details/fetchMovieDetails',
    async (_, {getState}) => {
        const store = getState();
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
            state.userRating = 0;
            state.comment = '';
            const feedback = localStorage.getItem(getFeedbackKey(state.movieId));
            if (feedback) {
                try {
                    const parsed = JSON.parse(feedback);
                    const rawRating = parsed.rating ?? 0;
                    const numRating = Number(rawRating);
                    const isValidRating =
                        Number.isInteger(numRating) && numRating >= 0 && numRating <= 5;
                    state.userRating = isValidRating ? numRating : 0;
                    state.comment = typeof parsed.comment === 'string' ? parsed.comment : '';
                } catch (error) {
                    console.error('Error parsing feedback:', error);
                    state.userRating = 0;
                    state.comment = '';
                }
            }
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
                state.loading = false;
            })
            .addCase(fetchMovieDetails.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || DEFAULT_ERROR_MESSAGE;
            })
            .addCase(fetchMovieDetails.pending, (state) => {
                state.details = null;
                state.loading = true;
                state.error = null;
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
