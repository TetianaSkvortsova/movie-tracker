import {fetchMovieDetails, setIsOpen, setMovieId} from "../store/detailsSlice.ts";
import {fetchActors} from "../store/actorsSlice.ts";
import {useAppDispatch} from "../store/hooks.ts";
import {useRef} from "react";

export function useMovieDetailsModal() {
    const dispatch = useAppDispatch();
    const requestsRef = useRef<{ abort: () => void }[]>([]);

    return ({isOpen, movieId}: { isOpen: boolean, movieId: number }) => {
        requestsRef.current.forEach((request) => request.abort());
        dispatch(setIsOpen(isOpen));
        dispatch(setMovieId(movieId));
        dispatch(fetchActors());
        dispatch(fetchMovieDetails());
    }
}