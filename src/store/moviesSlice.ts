import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {tmdbApi} from "../api/tmbd.ts";
import type {GenreState} from "../types/genre.types.ts";
import {mapMovieToStore} from "../components/utils/utils.ts";
import type {MoviesState} from "../types/movie.types.ts";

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
    async ({pageNum}: { pageNum: number; isLoadMore?: boolean }, {getState}) => {
        const response = await tmdbApi.get('/movie/top_rated', {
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
    async ({pageNum, searchQuery}: { pageNum: number; isLoadMore?: boolean, searchQuery: string }, {getState}) => {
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
        setWatchlist: (state, action) => {
            const [movieId, inWatchlist] = action.payload;
            const movieIndex = state.movies.findIndex(movie => movie.id === movieId);
            if (movieIndex !== -1) {
                state.movies[movieIndex].userList.watchlist = inWatchlist;
            }
        },
        setWatched: (state, action) => {
            const [movieId, isWatched] = action.payload;
            const movieIndex = state.movies.findIndex(movie => movie.id === movieId);
            if (movieIndex !== -1) {
                state.movies[movieIndex].userList.watched = isWatched;
            }
        },
        setFavorite: (state, action) => {
            const movieId = action.payload;
            const movieIndex = state.movies.findIndex(movie => movie.id === movieId);
            if (movieIndex !== -1) {
                const isFavorite = state.movies[movieIndex].userList.favorite;
                state.movies[movieIndex].userList.favorite = !isFavorite;
            }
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
    setFavorite,
    setWatchlist,
    setWatched,
} = moviesSlice.actions;
export default moviesSlice.reducer;