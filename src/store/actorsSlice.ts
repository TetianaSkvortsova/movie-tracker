import { type MovieDetails} from "./detailsSlice.ts";
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {tmdbApi} from "../api/tmbd.ts";
// import {mapDetailsToStore} from "../components/utils/utils.ts";

export type Actor = {
    id: number | null,
    name: string,
}

export interface ActorsState {
    actors: Actor[];
}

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
                }));
            })
    }
})

export default actorsSlice.reducer;