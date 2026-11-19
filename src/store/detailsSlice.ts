import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {tmdbApi} from "../api/tmbd.ts";
import {mapDetailsToStore} from "../components/utils/utils.ts";
// import type {Genre} from "./genresSlice.ts";
// import type {GenreState} from "./genresSlice.ts";
// import {mapMovieToStore} from "../components/utils/utils.ts";

export type DetailsState = {
    posterPath: string | null;
    title: string;
    backdropPath: string;
    genres: string[];
    originalTitle: string;
    voteAverage: number;
    releaseDate: string;
    runtime: number;
    overview: string;
}

export interface MovieDetails {
    isOpen: boolean;
    movieId: number | null;
    details: DetailsState | null;
}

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
                // console.log(action.payload);
            })
    }
})

export const {
    setIsOpen,
    setMovieId,
} = detailsSlice.actions;
export default detailsSlice.reducer;
/*
import type {Genre} from "./genresSlice.ts";
import type {MoviesState} from "./moviesSlice.ts";


export interface MovieDetails {
    id: number;
    title: string;
    posterPath: string;
    releaseDate: string;
    voteAverage: number;
    genre: Genre[];
    originalTitle: string;
    runtime: number;
    overview: string;
    actors: string[];
    avatarPath: string;
    name: string[];
    role: string;
}

const initialState: MovieDetails = {
    id: 0,
    title: '',
    posterPath: '',
    releaseDate: '',
    voteAverage: 0,
    genre: [],
    originalTitle: '',
    runtime: 0,
    overview: '',
    actors: [],
    avatarPath: '',
    name: [],
    role: ''
}

export default detailsSlice.reducer;*/
