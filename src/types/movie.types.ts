import type {SortBy} from "../components/utils/utils.ts";
import type {Genre} from "./genre.types.ts";

export interface Movie {
    id: number;
    title: string;
    posterPath: string;
    releaseDate: string;
    voteAverage: number;
    genre: Genre;
}

export interface MoviesState {
    movies: Movie[];
    sortBy: SortBy;
    loading: boolean;
    error: string | null;
    selectedGenres: string[];
    minRating: number;
    searchQuery: string;
    searchMovieLoading: boolean;
    searchMovieError: string | null;
    page: number;
    totalResults: number;
}