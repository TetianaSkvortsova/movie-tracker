import { createSelector } from '@reduxjs/toolkit';
import type {RootState} from "../store.ts";
import {applyFiltersAndSorting} from "../../components/utils/utils.ts";

const EMPTY_GENRES: number[] = []; // константа, щоб не створювати новий [] щоразу

const selectRawMovies = (state: RootState) => state.movies?.movies;
const selectSortBy = (state: RootState) => state.movies?.sortBy || 'voteAverage';
const selectSelectedGenres = (state: RootState) => state.movies?.selectedGenres || EMPTY_GENRES;
const selectMinRating = (state: RootState) => state.movies?.minRating || 0;

export const selectFilteredAndSortedMovies = createSelector(
    [selectRawMovies, selectSortBy, selectSelectedGenres, selectMinRating],
    (movies, sortBy, selectedGenres, minRating) => {
        return applyFiltersAndSorting(movies, {
            sortBy,
            selectedGenres,
            minRating,
        });
    }
);