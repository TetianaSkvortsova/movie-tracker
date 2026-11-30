import type {Movie} from "../../types/movie.types.ts";
import {Button, Col, Rate, Tag, Typography} from "antd";
import {IMG_BASE_URL} from "../../api/tmbd.ts";

const {Text} = Typography;

interface WatchedCardProps {
    movie: Movie;
}

export const WatchedCard = ({movie}: WatchedCardProps) => {
    return (
        <>
            {movie && (
                <Col key={movie.id} xs={24} md={12}>
                    <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700 flex gap-4">
                        <img
                            src={`${IMG_BASE_URL}${movie.posterPath}`}
                            alt={movie.title}
                            className="w-24 h-36 object-cover rounded-lg shadow" />
                        <div className="flex flex-col justify-between flex-1">
                            <div>
                                <div className="flex justify-between items-start">
                                    <h4 className="text-white font-bold text-base">{movie.title}</h4>
                                    <Tag color="green">Переглянуто</Tag>
                                </div>
                                <div className="my-2">
                                    <Text className="text-xs text-slate-400 block mb-1">Моя оцінка:</Text>
                                    <Rate
                                        // value={userRatings[movie.id] || 0}
                                        // onChange={(val) => handleRatingChange(movie.id, val)}
                                    />
                                </div>
                                {/*{userNotes[movie.id] && (
                                    <div className="bg-slate-900/60 p-2 rounded-lg text-xs text-slate-300 italic border border-slate-800 my-2">
                                        "{userNotes[movie.id]}"
                                    </div>
                                )}*/}
                            </div>
                            <div className="flex justify-end gap-2 mt-2">
                                <Button
                                    size="small"
                                    onClick={() => {
                                        // setSelectedMovie(movie);
                                        // setIsDetailOpen(true);
                                    }}
                                    className="text-xs"
                                >
                                    Редагувати нотатку
                                </Button>
                            </div>
                        </div>
                    </div>
                </Col>
            )}
        </>
    );
};