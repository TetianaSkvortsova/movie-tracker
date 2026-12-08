import type {Movie, MovieListType} from "../types/movie.types.ts";
import {createSlice, type PayloadAction} from "@reduxjs/toolkit";
import {loadUserLists} from "../components/utils/utils.ts";
import type {SavedCard, UserListsState} from "../types/userList.type.ts";
import type {BannerMovie} from "../types/banner.types.ts";

const initialState: UserListsState = {
    userLists: loadUserLists(),
}

export const userListsSlice = createSlice({
    name: 'userLists',
    initialState,
    reducers: {
        toggleMovieList: (state, action: PayloadAction<{ movie: Movie | SavedCard | BannerMovie; listType: MovieListType }>) => {
            const {movie: curMovie, listType} = action.payload;
            const existingMovie = state.userLists.find(movie => movie.id === curMovie.id);
            if (existingMovie) {
                existingMovie.userList[listType] = !existingMovie.userList[listType];
                const hasAnyTrue = Object.values(existingMovie.userList).includes(true);
                if (!hasAnyTrue) {
                    state.userLists = state.userLists.filter(movie => movie.id !== curMovie.id);
                }
            } else {
                const {voteAverage, ...rest} = curMovie as Movie;
                const newCard: SavedCard = {
                    ...rest,
                    userList: {
                        favorite: false,
                        watchlist: false,
                        watched: false,
                        [listType]: true,
                    },
                };
                state.userLists.push(newCard);
            }
        }
    },
})

export const {
    toggleMovieList,
} = userListsSlice.actions;
export default userListsSlice.reducer;
