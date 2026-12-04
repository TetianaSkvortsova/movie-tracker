import type {Movie, MoviesState} from "../../types/movie.types.ts";
import type {Genre} from "../../types/genre.types.ts";

export type SortBy = 'voteAverage' | 'releaseDate' | 'title';
export type FilterAndSortOptions = Pick<MoviesState, 'sortBy' | 'selectedGenres' | 'minRating'>;

export function applyFiltersAndSorting(movies: Movie[], {sortBy, minRating, selectedGenres}: FilterAndSortOptions) {
    if (!movies) {
        return [];
    }

    const filtered = movies.filter((movie) => {
        const matchesGenres = selectedGenres.length > 0
            ? selectedGenres.some((genre) => movie.genre?.id === Number(genre))
            : true;
        const matchesRating = movie.voteAverage >= minRating;
        return matchesGenres && matchesRating;
    });

    return filtered.sort((a, b) => {
        if (sortBy === 'voteAverage') {
            return b.voteAverage - a.voteAverage;
        }
        if (sortBy === 'title') {
            return a.title.localeCompare(b.title);
        }
        if (sortBy === 'releaseDate') {
            return Number(b.releaseDate) - Number(a.releaseDate);
        }
        return 0;
    });
}

function formatBaseMovie(movie: Record<string, any>) {
    return {
        id: movie.id,
        title: movie.title,
        posterPath: movie.poster_path,
        releaseDate: movie.release_date ? movie.release_date.slice(0, 4) : '',
        voteAverage: movie.vote_average ? Number(movie.vote_average.toFixed(1)) : 0,
        userRating: 0,
        userList: {
            watchlist: false,
            watched: false,
            favorite: false,
        }
    };
}

export function mapMovieToStore(response: Record<string, any>[], genres: Genre[]) {
    return response.map((movie) => ({
        ...formatBaseMovie(movie),
        genre: genres.find((genre) => genre.id === movie.genre_ids?.[0]) || {id: 0, name: 'Інше'},
    }));
}

export function mapBannerMoviesToStore(response: Record<string, any>[]) {
    return response.map((movie) => ({
        ...formatBaseMovie(movie),
        overview: movie.overview,
        backdropPath: movie.backdrop_path,
    }))
}

export function mapDetailsToStore(response: Record<string, any>) {
    return {
        posterPath: response.poster_path,
        title: response.title,
        backdropPath: response.backdrop_path,
        genres: response.genres.map((genre: Record<string, any>) => genre.name),
        originalTitle: response.original_title,
        voteAverage: response.vote_average,
        releaseDate: response.release_date ? response.release_date.slice(0, 4) : '',
        runtime: response.runtime,
        overview: response.overview,
    };
}

export function getFeedbackKey(movieId: number | null) {
    if (!movieId) return '';
    return `feedback-${movieId}`;
}

export function updateFeedback(movieId: number | null, value: { rating?: number, comment?: string }) {
    if (!movieId) return;
    const parsed = JSON.parse(localStorage.getItem(getFeedbackKey(movieId)) || 'null');
    const current = {rating: 0, comment: '', ...parsed};
    const updated = {...current, ...value};
    localStorage.setItem(getFeedbackKey(movieId), JSON.stringify(updated));
    return updated;
}

export function saveListIds(ids: number[], key: string) {
    try {
        localStorage.setItem(key, JSON.stringify(ids));
    } catch (error) {
        console.error('Error saving list IDs:', error);
    }
}

export function getListsIds(key: string): number[] {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) return [];

        const parsed: unknown = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error('Error getting list IDs:', error);
        return [];
    }
}

export function updateIds (idsList: number[], userListItem: boolean, userList: string, movieId: number){
    const updatedIds = userListItem ? idsList.filter((id) => id !== movieId) : [...idsList, movieId];
    saveListIds(updatedIds, userList);
}