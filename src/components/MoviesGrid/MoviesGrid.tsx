import {Col, Row, Typography, Tooltip, Button, Tag, Pagination} from "antd";
import {Film, Heart, Bookmark, Play, Star, Check} from "lucide-react";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";
import {useState} from "react";
import {TrailerModal} from "../TrailerModal/TrailerModal.tsx";
import {applyFiltersAndSorting} from "../utils/utils.ts";
import {fetchMovies, searchMovies} from "../../store/moviesSlice.ts";
import {fetchMovieDetails, setIsOpen, setMovieId} from "../../store/detailsSlice.ts";
import {fetchActors} from "../../store/actorsSlice.ts";

const {Title} = Typography;

export const MoviesGrid = () => {
    const dispatch = useAppDispatch();
    const IMG_BASE_URL = 'https://image.tmdb.org/t/p/w500';
    const movies = useAppSelector((state) => {
        return applyFiltersAndSorting(state.movies?.movies, {
            sortBy: state.movies?.sortBy || 'voteAverage',
            selectedGenres: state.movies?.selectedGenres || [],
            minRating: state.movies?.minRating || 0,
        });
    });
    const {loading, error, page, totalResults, searchQuery} = useAppSelector((state) => state.movies);
    const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);
    const [isTrailerOpen, setIsTrailerOpen] = useState<boolean>(false);
    const handleOpenTrailer = (movieId: number) => {
        setSelectedMovieId(movieId);
        setIsTrailerOpen(true);
    };
    const handleSetPage = ({pageNum, isLoadMore}: { pageNum: number; isLoadMore: boolean }) => {
        if (searchQuery === '') {
            dispatch(fetchMovies({pageNum, isLoadMore}));
        } else {
            dispatch(searchMovies({searchQuery, pageNum, isLoadMore}));
        }
    };

    const handleDetails = ({isOpen, movieId}: { isOpen: boolean, movieId: number }) => {
        dispatch(setIsOpen(isOpen));
        dispatch(setMovieId(movieId));
        dispatch(fetchActors());
        dispatch(fetchMovieDetails());
    }

    if (loading && !movies.length) {
        return <div className="text-center py-10">Завантаження фільмів... ⏳</div>;
    }

    if (error) {
        return <div className="text-red-500 text-center">Помилка: {error}</div>;
    }

    if (movies.length === 0) {
        return <div className="text-red-500 text-center">Такого фільму немає</div>;
    }
    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <Title level={4} className="!text-white !m-0 flex items-center gap-2">
                    <Film className="w-5 h-5 text-red-500"/>
                    <span>Каталог фільмів ({totalResults})</span>
                </Title>
            </div>

            <Row gutter={[20, 24]}>

                {movies.map((movie) => {
                    const isWatchlisted = false;
                    const isWatchedItem = false;
                    const isFav = true;
                    return (
                        <Col key={movie.id} xs={12} sm={8} md={6} lg={4}>
                            <div
                                onClick={() => {
                                    handleDetails({isOpen: true, movieId: movie.id});
                                }}
                                className="group relative bg-[#1e293b] rounded-xl overflow-hidden border border-slate-800 hover:border-slate-700 transition duration-300 cursor-pointer flex flex-col h-full shadow-lg hover:shadow-2xl hover:-translate-y-1"
                            >
                                <div className="relative aspect-[2/3] overflow-hidden bg-slate-800">
                                    <img
                                        src={`${IMG_BASE_URL}${movie.posterPath}`}
                                        alt={movie.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                    />
                                    <div
                                        className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition duration-300 p-3 flex flex-col justify-between z-10">
                                        <div className="flex justify-end gap-1.5">
                                            <Tooltip title={isFav ? "Улублено" : "Додати в улюблене"}>
                                                <button
                                                    // onClick={(e) => toggleFavorite(movie.id, e)}
                                                    className={`p-2 rounded-full backdrop-blur-md transition ${isFav ? 'bg-red-600 text-white' : 'bg-black/40 text-slate-300 hover:text-white'}`}
                                                >
                                                    <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`}/>
                                                </button>
                                            </Tooltip>

                                            <Tooltip title={isWatchlisted ? "В планах" : "Хочу подивитися"}>
                                                <button
                                                    // onClick={(e) => toggleWatchlist(movie.id, e)}
                                                    className={`p-2 rounded-full backdrop-blur-md transition ${isWatchlisted ? 'bg-indigo-600 text-white' : 'bg-black/40 text-slate-300 hover:text-white'}`}
                                                >
                                                    <Bookmark
                                                        className={`w-4 h-4 ${isWatchlisted ? 'fill-current' : ''}`}/>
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
                                                    handleOpenTrailer(movie.id);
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
                                    <div
                                        className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                                        {isWatchedItem ? (
                                            <Tag color="green"
                                                 className="text-[10px] m-0 border-none flex items-center gap-1">
                                                <Check className="w-3 h-3"/> Переглянуто
                                            </Tag>
                                        ) : isWatchlisted ? (
                                            <Tag color="blue" className="text-[10px] m-0 border-none">
                                                В планах
                                            </Tag>
                                        ) : (
                                            <span className="text-[10px] text-slate-500">Не переглянуто</span>
                                        )}

                                        {movie.voteAverage && (
                                            <span
                                                className="text-xs text-amber-400 font-bold flex items-center gap-0.5">
                                    ★ {movie.voteAverage}/10
                                  </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </Col>
                    )
                })}
            </Row>
            <div className="flex flex-col justify-center items-center mt-8">
                <Button onClick={() => handleSetPage({pageNum: page + 1, isLoadMore: true})}>Показати ще</Button>
                <div className="mt-8 flex justify-center">
                    <Pagination
                        current={page}
                        onChange={(pageNum) => handleSetPage({pageNum, isLoadMore: false})}
                        total={totalResults}
                        pageSize={20}
                        showSizeChanger={false}
                    />
                </div>
            </div>

            <TrailerModal
                movieId={selectedMovieId}
                visible={isTrailerOpen}
                onClose={() => setIsTrailerOpen(false)}
            />
        </div>
    );
};