import type {Movie} from "../../types/movie.types.ts";
import {Button, Tag, Tooltip} from "antd";
import {Bookmark, Check, Heart, Play, Star} from "lucide-react";
import {PosterPlaceholder} from "../PosterPlaceholder/PosterPlaceholder.tsx";
import {useState} from "react";
import {useAppDispatch} from "../../store/hooks.ts";
import {setFavorite, setWatchlist} from "../../store/moviesSlice.ts";
import {IMG_BASE_URL} from "../../api/tmbd.ts";

interface MovieCardProps {
    movie: Movie;
    onOpenDetails: (params: { isOpen: boolean; movieId: number }) => void;
    onOpenTrailer: (movieId: number) => void;
}

export const MovieCard = ({movie, onOpenDetails, onOpenTrailer}: MovieCardProps) => {
    const dispatch = useAppDispatch();
    const [isFavorite, setIsFavorite] = useState(false);
    const [inWatchlist, setInWatchlist] = useState(false);
    // const isWatchlisted = false;
    const isWatchedItem = false;
    // const isFav = false;
    const [isImageLoading, setIsImageLoading] = useState(false);

    const handleFavoriteClick = (id: number) => {
        setIsFavorite(!isFavorite);
        dispatch(setFavorite(id));
    }

    const handleWatchlistClick = (id: number) => {
        setInWatchlist(!inWatchlist);
        dispatch(setWatchlist(id));
    }

    return (
        <div
            onClick={() => onOpenDetails({isOpen: true, movieId: movie.id})}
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
                        <Tooltip title={isFavorite ? "Улюблено" : "Додати в улюблене"}>
                            <button
                                onClick={(e) => {
                                    handleFavoriteClick(movie.id);
                                    e.stopPropagation();
                                }}
                                className={`p-2 rounded-full backdrop-blur-md transition ${
                                    isFavorite ? 'bg-red-600 text-white' : 'bg-black/40 text-slate-300 hover:text-white'
                                }`}
                            >
                                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`}/>
                            </button>
                        </Tooltip>

                        <Tooltip title={inWatchlist ? "В планах" : "Хочу подивитися"}>
                            <button
                                onClick={(e) => {
                                    handleWatchlistClick(movie.id);
                                    e.stopPropagation();
                                }}
                                className={`p-2 rounded-full backdrop-blur-md transition ${
                                    inWatchlist ? 'bg-indigo-600 text-white' : 'bg-black/40 text-slate-300 hover:text-white'
                                }`}
                            >
                                <Bookmark className={`w-4 h-4 ${inWatchlist ? 'fill-current' : ''}`}/>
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
                    {isWatchedItem ? (
                        <Tag color="green" className="text-[10px] m-0 border-none flex items-center gap-1">
                            <Check className="w-3 h-3"/> Переглянуто
                        </Tag>
                    ) : inWatchlist ? (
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