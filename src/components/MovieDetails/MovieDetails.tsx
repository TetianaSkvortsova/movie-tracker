import {Button, Drawer, Rate, Tag, Typography, Input, Avatar, Spin} from "antd";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";
import {getUserFeedback, setIsOpen, setUserFeedback} from "../../store/detailsSlice.ts";
import {Calendar, Clock, Star, Bookmark, Check, Heart, MessageSquare} from "lucide-react";
import {useEffect} from "react";
import {updateFeedback} from "../utils/utils.ts";
import {toggleMovieList} from "../../store/userListsSlice.ts";
import type {MovieListType} from "../../types/movie.types.ts";
import {selectMovieById} from "../../store/selectors/selectMovieById.ts";
import {useListNotification} from "../../hooks/useListNotification.ts";

const {Text} = Typography;

export const MovieDetails = () => {
    const dispatch = useAppDispatch();

    const {movieId, comment, isOpen, userRating, details: selectedMovie, loading} = useAppSelector((state) => {
        return state.details
    })

    useEffect(() => {
        dispatch(getUserFeedback(movieId));
    }, [dispatch, movieId]);

    const savedMovie = useAppSelector((state) => {
        return state.userLists.userLists.find((movie) => movie.id === movieId)
    });

    const movie = useAppSelector(state => selectMovieById(state, Number(movieId)));

    const {watchlist, watched, favorite} = savedMovie ? savedMovie.userList : {
        watchlist: false,
        watched: false,
        favorite: false
    };

    const cast = useAppSelector((state) => {
        return state.actors.actors;
    });
    const showListNotification = useListNotification();

    const handleFeedbackChange = (movieId: number, value: { rating?: number, comment?: string }) => {
        const updated = updateFeedback(movieId, value);
        dispatch(setUserFeedback(updated));
    }

    const handleToggleList = (listType: MovieListType, userList: boolean) => {
        if (!movieId || !movie) return;
        dispatch(toggleMovieList({movie, listType}));
        showListNotification(listType, userList);
    }

    return (
        <div>
            <Drawer
                title={null}
                placement="right"
                size={640}
                onClose={() => dispatch(setIsOpen(false))}
                open={isOpen}
                closable={{'aria-label': 'Close Button'}}
                className="movie-details-drawer"
                styles={{body: {padding: 0, backgroundColor: '#0f172a'}}}
            >
                {loading ? (
                    <div
                        style={{
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <Spin size="large" />
                    </div>
                ) : selectedMovie ? (
                    <div className="relative text-white min-h-full pb-12">
                        <div className="relative h-72 w-full overflow-hidden">
                            <img
                                src={`https://image.tmdb.org/t/p/w1280${selectedMovie.backdropPath}`}
                                alt={selectedMovie.title}
                                className="w-full h-full object-cover"
                            />
                            <div
                                className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/70 to-transparent"/>
                        </div>
                        <div className="px-6 -mt-24 relative z-10 space-y-6">
                            <div className="flex gap-5 items-end">
                                <img
                                    src={`https://image.tmdb.org/t/p/w1280${selectedMovie.posterPath}`}
                                    alt={selectedMovie.title}
                                    className="w-32 h-48 object-cover rounded-xl shadow-2xl border-2 border-slate-700"
                                />
                                <div className="space-y-2 mb-1">
                                    <div className="flex flex-wrap gap-1">
                                        {selectedMovie.genres.map(g => (
                                            <Tag key={g} color="red" className="m-0 text-xs">{g}</Tag>
                                        ))}
                                    </div>
                                    <h2 className="text-2xl font-black text-white leading-tight">
                                        {selectedMovie.title}
                                    </h2>
                                    <Text className="text-slate-400 text-xs block">{selectedMovie.originalTitle}</Text>
                                    <div className="flex items-center gap-4 text-xs text-slate-300 pt-1">
                                        <span className="flex items-center gap-1 text-amber-400 font-bold">
                                            <Star className="w-3.5 h-3.5 fill-amber-400"/> {selectedMovie.voteAverage}/10
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3.5 h-3.5"/> {selectedMovie.releaseDate}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock className="w-3.5 h-3.5"/>
                                            {selectedMovie.runtime} хв
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center gap-3 py-2 border-y border-slate-800">
                                <Button
                                    type={watchlist ? "primary" : "default"}
                                    icon={<Bookmark className="w-4 h-4"/>}
                                    onClick={() => {
                                        if (!movieId) return;
                                        handleToggleList('watchlist', watchlist);
                                        if (watched) {
                                            handleToggleList('watched', watched);
                                        }
                                    }}
                                    className="rounded-lg text-xs"
                                >
                                    {watchlist ? "У планах" : "+ В списки"}
                                </Button>
                                <Button
                                    type={watched ? "primary" : "default"}
                                    icon={<Check className="w-4 h-4"/>}
                                    onClick={() => {
                                        if (!movieId) return;
                                        handleToggleList('watched', watched);
                                        if (watchlist) {
                                            handleToggleList('watchlist', watchlist);
                                        }
                                    }}
                                    className="rounded-lg text-xs"
                                >
                                    {watched ? "Переглянуто" : "Позначити переглянутим"}
                                </Button>
                                <Button
                                    type={favorite ? "primary" : "default"}
                                    danger
                                    icon={<Heart className="w-4 h-4"/>}
                                    onClick={() => {
                                        handleToggleList('favorite', favorite);
                                    }}
                                    className="rounded-lg text-xs"
                                >
                                    Улюблене
                                </Button>
                            </div>
                            <div className="space-y-2">
                                <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Опис
                                    сюжету</h4>
                                <p className="text-slate-300 text-sm leading-relaxed">{selectedMovie.overview}</p>
                            </div>
                            <div className="bg-slate-800/60 p-4 rounded-xl border border-slate-700 space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                                        <MessageSquare className="w-4 h-4"/> Ваша персональна нотатка & оцінка
                                    </span>
                                </div>

                                <div>
                                    <Text className="text-xs text-slate-400 block mb-1">Ваша оцінка:</Text>
                                    <Rate
                                        value={userRating || 0}
                                        onChange={(val) => {
                                            if (!movieId) return;
                                            handleFeedbackChange(movieId, {rating: val});
                                        }}
                                    />
                                </div>
                                <Input.TextArea
                                    key={`${movieId}-${comment}`}
                                    rows={3}
                                    placeholder="Залиште власну нотатку про цей фільм (збережеться в localStorage)..."
                                    defaultValue={comment || ''}
                                    onBlur={(e) => {
                                        if (!movieId) return;
                                        handleFeedbackChange(movieId, {comment: e.target.value});
                                    }}
                                    className="bg-slate-900 border-slate-700 text-xs placeholder-slate-500 rounded-lg"
                                />
                            </div>
                            <div className="space-y-3">
                                <h4 className="text-sm font-bold text-slate-300 uppercase tracking-wider">Акторський
                                    склад</h4>
                                <div className="grid grid-cols-2 gap-3">
                                    {cast.map(actor => (
                                        <div
                                            key={actor.id}
                                            className="flex items-center gap-3 p-2 rounded-lg bg-slate-800/40 border border-slate-800 hover:bg-slate-800 transition cursor-pointer"
                                        >
                                            <Avatar src={actor.avatarPath} size={40}/>
                                            <div className="overflow-hidden">
                                                <p className="text-xs font-bold text-white truncate">{actor.name}</p>
                                                <p className="text-[11px] text-slate-400 truncate">{actor.character}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ) : null}
            </Drawer>
        </div>
    );
};