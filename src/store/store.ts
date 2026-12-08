import {combineReducers, configureStore, createListenerMiddleware} from "@reduxjs/toolkit";
import moviesReducer from './moviesSlice.ts';
import bannerReducer from './bannerSlice';
import genresReducer from './genresSlice';
import detailsReducer from './detailsSlice';
import actorsReducer from './actorsSlice';
import userListReducer from './userListsSlice';
import {saveUserLists} from "../components/utils/utils.ts";

const rootReducer = combineReducers({
    movies: moviesReducer,
    banner: bannerReducer,
    genres: genresReducer,
    details: detailsReducer,
    actors: actorsReducer,
    userLists: userListReducer,
})
export const listenerMiddleware = createListenerMiddleware();
const startAppListening = listenerMiddleware.startListening.withTypes<RootState, AppDispatch>();
startAppListening({
    predicate: (_, currentState, previousState) => {
        return (currentState).userLists.userLists !== (previousState).userLists.userLists;
    },
    effect: (_, listenerApi) => {
        const state = listenerApi.getState();
        saveUserLists(state.userLists.userLists);
    },
});

export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().prepend(listenerMiddleware.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;