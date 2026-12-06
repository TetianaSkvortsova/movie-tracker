import {fetchMovieDetails, setIsOpen, setMovieId} from "../store/detailsSlice.ts";
import {fetchActors} from "../store/actorsSlice.ts";
import {useAppDispatch} from "../store/hooks.ts";

export function useMovieDetailsModal() {
    const dispatch = useAppDispatch();

    return ({isOpen, movieId}: { isOpen: boolean, movieId: number }) => {
        dispatch(setIsOpen(isOpen));
        dispatch(setMovieId(movieId));
        dispatch(fetchActors());
        dispatch(fetchMovieDetails());
    }
}