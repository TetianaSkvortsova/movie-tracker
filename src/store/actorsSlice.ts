import {createSlice} from "@reduxjs/toolkit";
import {IMG_BASE_URL, tmdbApi} from "../api/tmbd.ts";
import type { ActorsState, ActorApiResponse} from "../types/actor.types.ts";
import {DEFAULT_ERROR_MESSAGE} from "../constants/constants.ts";
import {createAppAsyncThunk} from "./hooks.ts";

const initialState: ActorsState = {
    actors: [],
    loading: false,
    error: null,
};

export const fetchActors = createAppAsyncThunk(
    'actors/fetchActors',
    async (_, {getState}) => {
        const store = getState();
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
                state.actors = action.payload.map((actor: ActorApiResponse) => ({
                    id: actor.id,
                    name: actor.name,
                    avatarPath: actor.profile_path ? IMG_BASE_URL + actor.profile_path : '',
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