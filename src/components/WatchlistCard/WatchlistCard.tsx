import type {Movie} from "../../types/movie.types.ts";
import {Button, Col, Typography} from "antd";
import {IMG_BASE_URL} from "../../api/tmbd.ts";
import {Check} from "lucide-react";

const {Text} = Typography;

interface WatchlistCardProps {
    movie: Movie;
}
export const WatchlistCard = ({movie}: WatchlistCardProps) => {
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
                                    type="primary"
                                    icon={<Check className="w-3.5 h-3.5" />}
                                    // onClick={(e) => toggleWatched(movie.id, e)}
                                    className="bg-emerald-600 hover:bg-emerald-700 text-xs"
                                >
                                    Переглянуто
                                </Button>
                                <Button
                                    size="small"
                                    danger
                                    // onClick={(e) => toggleWatchlist(movie.id, e)}
                                    className="text-xs"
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