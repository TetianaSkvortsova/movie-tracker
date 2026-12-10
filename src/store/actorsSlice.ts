import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {tmdbApi} from "../api/tmbd.ts";
import type {ActorsState} from "../types/actor.types.ts";
import type {MovieDetails} from "../types/detail.types.ts";
import {DEFAULT_ERROR_MESSAGE} from "../constants/constants.ts";

const initialState: ActorsState = {
    actors: [],
    loading: false,
    error: null,
};

export const fetchActors = createAsyncThunk(
    'actors/fetchActors',
    async (_, {getState}) => {
        const store = getState() as { details: MovieDetails };
        const movieId = store.details.movieId;
        const response = await tmdbApi.get(`/movie/${movieId}/credits`);
        return response.data.cast.slice(0, 4);
    }
)

const actorsSlice = createSlice({
    name: 'actors',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchActors.fulfilled, (state, action) => {
                state.loading = false;
                state.actors = action.payload.map((actor: Record<string, any>) => ({
                    id: actor.id,
                    name: actor.name,
                    avatarPath: actor.profile_path ? `https://image.tmdb.org/t/p/w500${actor.profile_path}` : '',
                    character: actor.character,
                }));
            })
            .addCase(fetchActors.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message || DEFAULT_ERROR_MESSAGE;
            })
            .addCase(fetchActors.pending, (state) => {
                state.actors = [];
                state.loading = true;
                state.error = null;
            })
    }
})

export default actorsSlice.reducer;