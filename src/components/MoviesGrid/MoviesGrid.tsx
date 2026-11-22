import {Col, Row, Typography, Button, Pagination} from "antd";
import {Film} from "lucide-react";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";
import {useState} from "react";
import {TrailerModal} from "../TrailerModal/TrailerModal.tsx";
import {applyFiltersAndSorting} from "../utils/utils.ts";
import {fetchMovies, searchMovies} from "../../store/moviesSlice.ts";
import {fetchMovieDetails, setIsOpen, setMovieId} from "../../store/detailsSlice.ts";
import {fetchActors} from "../../store/actorsSlice.ts";
import {MovieCard} from "../MovieCard/MovieCard.tsx";

const {Title} = Typography;

export const MoviesGrid = () => {
    const dispatch = useAppDispatch();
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
                    return (
                        <Col key={movie.id} xs={12} sm={8} md={6} lg={4}>
                            <MovieCard
                                movie={movie}
                                onOpenDetails={handleDetails}
                                onOpenTrailer={handleOpenTrailer}
                            />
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