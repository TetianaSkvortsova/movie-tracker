import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {tmdbApi} from "../api/tmbd.ts";
import type {ActorsState} from "../types/actor.types.ts";
import type {MovieDetails} from "../types/detail.types.ts";

const initialState: ActorsState = {
   actors: [],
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
                state.actors = action.payload.map((actor: Record<string, any>) => ({
                    id: actor.id,
                    name: actor.name,
                    avatarPath: actor.profile_path ? `https://image.tmdb.org/t/p/w500${actor.profile_path}` : '',
                    character: actor.character,
                }));
            })
    }
})

export default actorsSlice.reducer;