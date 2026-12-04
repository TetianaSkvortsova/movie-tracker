import type {Movie} from "../../types/movie.types.ts";
import {Button, Col, Typography} from "antd";
import {IMG_BASE_URL} from "../../api/tmbd.ts";
import {Check} from "lucide-react";
import {setWatched, setWatchlist} from "../../store/moviesSlice.ts";
import {useAppDispatch} from "../../store/hooks.ts";
import {useMovieLists} from "../../hooks/useMovieLists.ts";

const {Text} = Typography;

interface WatchlistCardProps {
    movie: Movie;
}
export const WatchlistCard = ({movie}: WatchlistCardProps) => {
    const dispatch = useAppDispatch();
    const toggleWatchlist = useMovieLists('watchlist', movie);
    const toggleWatchedList = useMovieLists('watched', movie);

    const handleClickWatchedList = () => {
        if (!movie.id) return;
        dispatch(setWatchlist([movie.id, false]));
        dispatch(setWatched([movie.id, true]));
        toggleWatchedList();
        toggleWatchlist();
    }

    const handleClickWatchlist = () => {
        if (!movie.id) return;
        dispatch(setWatchlist([movie.id, false]));
        toggleWatchlist();
    }
    return (
        <>
            {movie && (
                <Col key={movie.id} xs={24} sm={12} md={8}>
                    <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700 flex gap-4">
                        <img src={`${IMG_BASE_URL}${movie.posterPath}`}
                             alt={movie.title}
                             className="w-20 h-28 object-cover rounded-lg shadow" />
                        <div className="flex flex-col justify-between flex-1">
                            <div>
                                <h4 className="text-white font-bold text-base">{movie.title}</h4>
                                <Text className="text-slate-400 text-xs block mb-2">{movie.releaseDate} • {movie.genre.name}</Text>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button
                                    size="small"
                                    icon={<Check className="w-3.5 h-3.5" />}
                                    onClick={(e) => {
                                        handleClickWatchedList();
                                        e.stopPropagation();
                                    }}
                                    className="!bg-transparent !border-emerald-500 !text-emerald-500 hover:!bg-emerald-600 hover:!border-emerald-600 hover:!text-white text-xs"
                                >
                                    Переглянуто
                                </Button>
                                <Button
                                    size="small"
                                    onClick={(e) => {
                                        handleClickWatchlist();
                                        e.stopPropagation();
                                    }}
                                    className="!bg-transparent !border-red-500 !text-red-500 hover:!bg-red-600 hover:!border-red-600 hover:!text-white text-xs"
                                >
                                    Видалити
                                </Button>
                            </div>
                        </div>
                    </div>
                </Col>
            )}
        </>
    );
};