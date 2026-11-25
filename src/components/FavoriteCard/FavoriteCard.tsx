import {Col, Typography} from "antd";
import type {Movie} from "../../types/movie.types.ts";
import {IMG_BASE_URL} from "../../api/tmbd.ts";

const {Text} = Typography;

interface FavoriteCardProps {
    movie: Movie;
}

export const FavoriteCard = ({movie}: FavoriteCardProps) => {
    return (
        <>
            {movie && (
                <Col key={movie.id} xs={12} sm={8} md={6}>
                    <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 relative group">
                        <img src={`${IMG_BASE_URL}${movie.posterPath}`}
                             alt={movie.title}
                             className="w-full aspect-[2/3] object-cover"/>
                        <div className="flex flex-col justify-between flex-1">
                            <div className="p-3">
                                <h4 className="text-white font-bold text-sm truncate">{movie.title}</h4>
                                <Text className="text-xs text-slate-400">{movie.releaseDate}</Text>
                            </div>
                        </div>
                    </div>
                </Col>
            )}
        </>
    );
};