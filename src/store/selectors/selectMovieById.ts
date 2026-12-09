import type {RootState} from "../store.ts";
import type {Movie} from "../../types/movie.types.ts";
import type {SavedCard} from "../../types/userList.type.ts";
import type {BannerMovie} from "../../types/banner.types.ts";

export const selectMovieById = (
    state: RootState,
    movieId: number
): Movie | SavedCard | BannerMovie | undefined => {
    const fromUserLists = state.userLists.userLists.find(movie => movie.id === movieId);
    if (fromUserLists) return fromUserLists;

    const fromBanner = state.banner.bannerMovies.find(movie => movie.id === movieId);
    if (fromBanner) return fromBanner;

    const fromMovies = state.movies.movies.find(m => m.id === movieId);
    if (fromMovies) return fromMovies;

    return undefined;
};