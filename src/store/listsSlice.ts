import {createSlice} from "@reduxjs/toolkit";
import type {ListsState} from "../types/lists.types.ts";

const initialState: ListsState = {
    watchlist: [],
    watched: [],
    favorites: [],
}

const listsSlice = createSlice({
    name: 'lists',
    initialState,
    reducers: {},
})

export default listsSlice.reducer;