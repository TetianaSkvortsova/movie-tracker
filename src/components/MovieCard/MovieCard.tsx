import type {MovieCardProps} from "../../types/movie.types.ts";
import {Button, Tag, Tooltip} from "antd";
import {Bookmark, Check, Heart, Play, Star} from "lucide-react";
import {PosterPlaceholder} from "../PosterPlaceholder/PosterPlaceholder.tsx";
import {useState} from "react";
import {useAppDispatch} from "../../store/hooks.ts";
import {setFavorite, setWatched, setWatchlist} from "../../store/moviesSlice.ts";
import {IMG_BASE_URL} from "../../api/tmbd.ts";
import {useMovieLists} from "../../hooks/useMovieLists.ts";
import {useMovieDetailsModal} from "../../hooks/useMovieDetailsModal.ts";

export const MovieCard = ({movie, onOpenTrailer}: MovieCardProps) => {
    const dispatch = useAppDispatch();
    const [isImageLoading, setIsImageLoading] = useState(false);
    const {watchlist, watched, favorite} = movie.userList;

    const toggleFavorite = useMovieLists('favorite', movie);
    const toggleWatchlist = useMovieLists('watchlist', movie);
    const toggleWatchedList = useMovieLists('watched', movie);

    const handleOpenDetails = useMovieDetailsModal();

    const handleClickFavorite = () => {
        dispatch(setFavorite(movie.id));
        toggleFavorite();
    }

    const handleClickWatchlist = () => {
        dispatch(setWatchlist([movie.id, !watchlist]));
        toggleWatchlist();
    }

    return (
        <div
            onClick={() => {
                handleOpenDetails({isOpen: true, movieId: movie.id})
            }}
            className="group relative bg-[#1e293b] rounded-xl overflow-hidden border border-slate-800 hover:border-slate-700 transition duration-300 cursor-pointer flex flex-col h-full shadow-lg hover:shadow-2xl hover:-translate-y-1"
        >
            <div className="relative aspect-[2/3] overflow-hidden bg-slate-800">
                {movie.posterPath && !isImageLoading
                    ? <img
                        src={`${IMG_BASE_URL}${movie.posterPath}`}
                        alt={movie.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        onError={() => {
                            setIsImageLoading(true);
                        }}
                    />
                    : <PosterPlaceholder title={movie.title}/>
                }

                <div
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-300 p-3 flex flex-col justify-between z-10">
                    <div className="flex justify-end gap-1.5">
                        <Tooltip title={favorite ? "Улюблено" : "Додати в улюблене"}>
                            <button
                                onClick={(e) => {
                                    handleClickFavorite()
                                    e.stopPropagation();
                                }}
                                className={`p-2 rounded-full backdrop-blur-md transition ${
                                    favorite ? 'bg-red-600 text-white' : 'bg-black/40 text-slate-300 hover:text-white'
                                }`}
                            >
                                <Heart className={`w-4 h-4 ${favorite ? 'fill-current' : ''}`}/>
                            </button>
                        </Tooltip>

                        <Tooltip title={watchlist ? "В планах" : "Хочу подивитися"}>
                            <button
                                onClick={(e) => {
                                    handleClickWatchlist();
                                    if (watched) {
                                        dispatch(setWatched([movie.id, false]));
                                        toggleWatchedList();
                                    }
                                    e.stopPropagation();
                                }}
                                className={`p-2 rounded-full backdrop-blur-md transition ${
                                    watchlist ? 'bg-indigo-600 text-white' : 'bg-black/40 text-slate-300 hover:text-white'
                                }`}
                            >
                                <Bookmark className={`w-4 h-4 ${watchlist ? 'fill-current' : ''}`}/>
                            </button>
                        </Tooltip>
                    </div>
                    <div className="space-y-2">
                        <Button
                            type="primary"
                            block
                            size="small"
                            icon={<Play className="w-3.5 h-3.5 fill-current"/>}
                            onClick={(e) => {
                                e.stopPropagation();
                                onOpenTrailer(movie.id);
                            }}
                            className="bg-red-600 hover:bg-red-700 text-xs font-semibold rounded-lg"
                        >
                            Трейлер
                        </Button>
                    </div>
                </div>
                <div className="absolute top-2 left-2 z-0">
                    <span
                        className="bg-black/70 backdrop-blur-md text-amber-400 text-xs font-bold px-2 py-1 rounded-md flex items-center gap-1">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400"/> {movie.voteAverage}
                    </span>
                </div>
            </div>
            <div className="p-3 flex flex-col justify-between flex-grow">
                <div>
                    <h3 className="text-white font-bold text-sm line-clamp-1 group-hover:text-red-400 transition">
                        {movie.title}
                    </h3>
                    <div className="flex items-center justify-between text-xs text-slate-400 mt-1">
                        <span>{movie.releaseDate}</span>
                        <span className="truncate max-w-[80px]">{movie.genre?.name}</span>
                    </div>
                </div>
                <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                    {watched ? (
                        <Tag color="green" className="text-[10px] m-0 border-none flex items-center gap-1">
                            <Check className="w-3 h-3"/> Переглянуто
                        </Tag>
                    ) : watchlist ? (
                        <Tag color="blue" className="text-[10px] m-0 border-none">
                            В планах
                        </Tag>
                    ) : (
                        <span className="text-[10px] text-slate-500">Не переглянуто</span>
                    )}

                    {movie.voteAverage && (
                        <span className="text-xs text-amber-400 font-bold flex items-center gap-0.5">
                            ★ {movie.voteAverage}/10
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};