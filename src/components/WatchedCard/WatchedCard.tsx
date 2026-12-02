import type {Movie} from "../../types/movie.types.ts";
import {Button, Col, Rate, Tag, Typography} from "antd";
import {IMG_BASE_URL} from "../../api/tmbd.ts";
import {getFeedbackKey, updateFeedback} from "../utils/utils.ts";
import {fetchMovieDetails, setIsOpen, setMovieId, setUserFeedback} from "../../store/detailsSlice.ts";
import {fetchActors} from "../../store/actorsSlice.ts";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";

const {Text} = Typography;

interface WatchedCardProps {
    movie: Movie;
}

export const WatchedCard = ({movie}: WatchedCardProps) => {
    const dispatch = useAppDispatch();
    const updatedFeedbackId = useAppSelector((state) => (state.details.movieId));
    const updatedRating = useAppSelector((state) => (state.details.userRating));
    const {
        rating,
        comment
    } = JSON.parse(localStorage.getItem(getFeedbackKey(movie.id)) || `{"rating": 0, "comment": ""}`);

    const handleFeedbackChange = (movieId: number, value: { rating?: number, comment?: string }) => {
        const updated = updateFeedback(movieId, value);
        dispatch(setUserFeedback(updated));
    }
    const activeRating = updatedFeedbackId === movie.id ? updatedRating : rating;

    const updatedComment = useAppSelector((state) => (state.details.comment));
    const activeComment = updatedFeedbackId === movie.id ? updatedComment : comment;

    const handleDetails = ({isOpen, movieId}: { isOpen: boolean, movieId: number }) => {
        dispatch(setIsOpen(isOpen));
        dispatch(setMovieId(movieId));
        dispatch(fetchActors());
        dispatch(fetchMovieDetails());
    }
    return (
        <>
            {movie && (
                <Col key={movie.id} xs={24} md={12}>
                    <div className="bg-slate-800/80 rounded-xl p-4 border border-slate-700 flex gap-4">
                        <img
                            src={`${IMG_BASE_URL}${movie.posterPath}`}
                            alt={movie.title}
                            className="w-24 h-36 object-cover rounded-lg shadow"/>
                        <div className="flex flex-col justify-between flex-1">
                            <div>
                                <div className="flex justify-between items-start">
                                    <h4 className="text-white font-bold text-base">{movie.title}</h4>
                                    <Tag color="green">Переглянуто</Tag>
                                </div>
                                <div className="my-2">
                                    <Text className="text-xs text-slate-400 block mb-1">Моя оцінка:</Text>
                                    <Rate
                                        value={activeRating || 0}
                                        onChange={(val) => handleFeedbackChange(movie.id, {rating: val})}
                                    />
                                </div>
                                {comment && (
                                    <div
                                        className="bg-slate-900/60 p-2 rounded-lg text-xs text-slate-300 italic border border-slate-800 my-2">
                                        "{activeComment}"
                                    </div>
                                )}
                            </div>
                            <div className="flex justify-end gap-2 mt-2">
                                <Button
                                    size="small"
                                    onClick={() => {
                                        handleDetails({isOpen: true, movieId: movie.id})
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