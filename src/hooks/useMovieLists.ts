import {useAppSelector} from "../store/hooks.ts";
import {useMemo} from "react";
import {updateIds} from "../components/utils/utils.ts";
import type {Movie, MovieListType} from "../types/movie.types.ts";

export function useMovieLists(listName: MovieListType, movie: Movie | undefined) {
    const movies = useAppSelector((state) => {
        return state.movies.movies;
    });

    const currentListIds = useMemo(() => {
        if (!listName) return [];
        return movies.filter((item) => item.userList[listName]).map((item) => item.id);
    }, [movies, listName]);

    if (!movie) return () => {};

    const listItem = movie.userList[listName];

    return () => {
        updateIds(currentListIds, listItem, listName, movie.id);
    };
}

