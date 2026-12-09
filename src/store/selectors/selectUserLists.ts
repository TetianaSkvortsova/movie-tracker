import type {RootState} from "../store.ts";
import {createSelector} from "@reduxjs/toolkit";

const selectUserLists = (state: RootState) => state.userLists.userLists;
export const selectWatchlist  = createSelector([selectUserLists], (movies) => movies.filter((m) => m.userList.watchlist));
export const selectWatched = createSelector([selectUserLists], (movies) => movies.filter((m) => m.userList.watched));
export const selectFavorites = createSelector([selectUserLists], (movies) => movies.filter((m) => m.userList.favorite));