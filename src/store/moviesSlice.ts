import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {tmdbApi} from "../api/tmbd.ts";
import type {Genre, GenreState} from "./genresSlice.ts";
import {mapMovieToStore, type SortBy} from "../components/utils/utils.ts";

export interface Movie {
    id: number;
    title: string;
    posterPath: string;
    releaseDate: string;
    voteAverage: number;
    genre: Genre;
}

export interface MoviesState {
    movies: Movie[];
    sortBy: SortBy;
    loading: boolean;
    error: string | null;
    selectedGenres: string[];
    minRating: number;
    searchQuery: string;
    searchMovieLoading: boolean;
    searchMovieError: string | null;
    page: number;
    totalResults: number;
}

const initialState: MoviesState = {
    movies: [],
    loading: false,
    error: null,
    sortBy: 'voteAverage',
    selectedGenres: [],
    minRating: 0,
    searchQuery: '',
    searchMovieLoading: false,
    searchMovieError: null,
    page: 1,
    totalResults: 0,
}
export const fetchMovies = createAsyncThunk(
    'movies/fetchMovies',
    async ({ pageNum }: { pageNum: number; isLoadMore?: boolean }, {getState}) => {
        const response = await tmdbApi.get('/discover/movie', {
            params: {
                sort_by: 'vote_average.desc',
                page: pageNum,
            }
        });
        const genresState = getState() as { genres: GenreState };
        const genresList = genresState.genres.genres;
        return {
            movies: mapMovieToStore(response.data.results, genresList),
            totalResults: response.data.total_results,
        }
    })

export const searchMovies = createAsyncThunk(
    'movies/searchMovies',
    async ({ pageNum, searchQuery }: { pageNum: number; isLoadMore?: boolean, searchQuery: string }, {getState}) => {
        if (!searchQuery.trim()) {
            return {movies: [], totalResults: 0};
        }

        const response = await tmdbApi.get('/search/movie', {
            params: {
                query: searchQuery,
                page: pageNum,
            },
        });
        const state = getState() as { genres: GenreState };
        const genresList = state.genres.genres;
        return {
            movies: mapMovieToStore(response.data.results, genresList),
            totalResults: response.data.total_results,
        }
    });

const moviesSlice = createSlice({
    name: 'movies',
    initialState,
    reducers: {
        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload;
        },
        setGenreFilter: (state, action) => {
            state.selectedGenres = action.payload;
        },
        setMinRatingFilter: (state, action) => {
            state.minRating = action.payload;
        },
        setSortBy: (state, action) => {
            state.sortBy = action.payload;
        },
        resetFilters: (state) => {
            state.sortBy = 'voteAverage';
            state.selectedGenres = [];
            state.minRating = 0;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchMovies.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchMovies.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || 'Помилка завантаження';
            })
            .addCase(fetchMovies.fulfilled, (state, action) => {
                state.loading = false;
                state.page = action.meta.arg.pageNum;
                state.totalResults = action.payload.totalResults;
                state.movies = action.meta.arg.isLoadMore
                    ? state.movies = [...state.movies, ...action.payload.movies]
                    : action.payload.movies;
            })
            .addCase(searchMovies.pending, (state) => {
                state.searchMovieLoading = true;
                state.searchMovieError = null;
            })
            .addCase(searchMovies.rejected, (state, action) => {
                state.searchMovieLoading = false;
                state.searchMovieError = action.error.message || 'Помилка завантаження';
            })
            .addCase(searchMovies.fulfilled, (state, action) => {
                state.totalResults = action.payload.totalResults;
                state.page = action.meta.arg.pageNum;
                state.movies = action.meta.arg.isLoadMore
                    ? [...state.movies, ...action.payload.movies]
                    : action.payload.movies;
                state.searchMovieLoading = false;
            })
    }
})
export const {
    setSearchQuery,
    setSortBy,
    setGenreFilter,
    setMinRatingFilter,
    resetFilters,
} = moviesSlice.actions;
export default moviesSlice.reducer;