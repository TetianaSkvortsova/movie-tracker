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

    // 2. Перевіряємо банер (якщо там лежить один об'єкт або масив)
    const fromBanner = state.banner.bannerMovies.find(movie => movie.id === movieId);
    if (fromBanner) return fromBanner;

    // 3. Шукаємо в основному списку фільмів (каталозі)
    const fromMovies = state.movies.movies.find(m => m.id === movieId);
    if (fromMovies) return fromMovies;

    // 4. Коли з'явиться searchSlice — просто додаси ще один рядок сюди:
    // return state.search.results.find(m => m.id === movieId);

    return undefined;
};