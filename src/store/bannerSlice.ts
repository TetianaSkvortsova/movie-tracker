import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {tmdbApi} from "../api/tmbd.ts";
import type {BannerState} from "../types/banner.types.ts";
import {mapBannerMoviesToStore} from "../components/utils/utils.ts";
import type {GenreState} from "../types/genre.types.ts";
import type {RootState} from "./store.ts";
import {DEFAULT_ERROR_MESSAGE} from "../constants/constants.ts";

const initialBannerState: BannerState = {
    bannerMovies: [],
    loading: false,
    error: null,
};

export const fetchWeeklyTrends = createAsyncThunk(
    'bannerMovies/fetchWeeklyTrends',
    async (_, {getState}) => {
        const weeklyTrends = await tmdbApi.get('/trending/movie/week');
        const genresState = getState() as { genres: GenreState };
        const genresList = genresState.genres.genres;
        return mapBannerMoviesToStore(weeklyTrends.data.results, genresList);
    },
    {condition: (_, {getState}) =>
        {
            const state = getState() as RootState;
            return state.banner.bannerMovies.length === 0;
        }}
);

const bannerMoviesSlice = createSlice({
    name: 'bannerMovies',
    initialState: initialBannerState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchWeeklyTrends.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchWeeklyTrends.fulfilled, (state, action) => {
                state.loading = false;
                state.bannerMovies = action.payload;
            })
            .addCase(fetchWeeklyTrends.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || DEFAULT_ERROR_MESSAGE;
            });
    },
});

export default bannerMoviesSlice.reducer;