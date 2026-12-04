import type {SortBy} from "../components/utils/utils.ts";
import type {Genre} from "./genre.types.ts";

export type MovieListType ='favorite' | 'watchlist' | 'watched';

export interface UserList {
    watchlist: boolean;
    watched: boolean;
    favorite: boolean;
}

export interface Movie {
    id: number;
    title: string;
    posterPath: string;
    releaseDate: string;
    voteAverage: number;
    genre: Genre;
    userList: UserList;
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

export interface MovieCardProps {
    movie: Movie;
    onOpenDetails: (params: { isOpen: boolean; movieId: number }) => void;
    onOpenTrailer: (movieId: number) => void;
}