import {Col, Row, Typography, Button, Pagination} from "antd";
import {Film} from "lucide-react";
import {useAppDispatch, useAppSelector} from "../../store/hooks.ts";
import {useState} from "react";
import {TrailerModal} from "../TrailerModal/TrailerModal.tsx";
import {fetchMovies, searchMovies} from "../../store/moviesSlice.ts";
import {MovieCard} from "../MovieCard/MovieCard.tsx";
import {selectFilteredAndSortedMovies} from "../../store/selectors/moviesSelectors.ts";
import {MOVIES_AMOUNT, TMDB_PAGE_AMOUNT, TMDB_PAGE_SIZE} from "../../constants/constants.ts";

const {Title} = Typography;

export const MoviesGrid = () => {
    const dispatch = useAppDispatch();
    const movies = useAppSelector(selectFilteredAndSortedMovies);
    const {loading, error, page, totalResults, searchQuery} = useAppSelector((state) => state.movies);
    const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);
    const [isTrailerOpen, setIsTrailerOpen] = useState<boolean>(false);
    const pages = totalResults > TMDB_PAGE_AMOUNT/TMDB_PAGE_SIZE ? MOVIES_AMOUNT : totalResults;

    const handleOpenTrailer = (movieId: number) => {
        setSelectedMovieId(movieId);
        setIsTrailerOpen(true);
    };

    const handleSetPage = ({pageNum, isLoadMore}: { pageNum: number; isLoadMore: boolean }) => {
        if (!searchQuery.trim() && pageNum <= TMDB_PAGE_AMOUNT) {
            dispatch(fetchMovies({pageNum, isLoadMore}));
        } else {
            dispatch(searchMovies({searchQuery, pageNum, isLoadMore}));
        }
    };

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
                <Title level={4} className="text-white! m-0! flex items-center gap-2">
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
                                onOpenTrailer={handleOpenTrailer}
                            />
                        </Col>
                    )
                })}
            </Row>
            <div className="flex flex-col justify-center items-center mt-8">
                <Button
                    disabled={page >= TMDB_PAGE_AMOUNT}
                    onClick={() => handleSetPage({pageNum: page + 1, isLoadMore: true})}>Показати ще</Button>
                <div className="mt-8 flex justify-center">
                    <Pagination
                        current={page}
                        onChange={(pageNum) => handleSetPage({pageNum, isLoadMore: false})}
                        total={pages}
                        pageSize={TMDB_PAGE_SIZE}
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