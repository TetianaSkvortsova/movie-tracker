import {Col, Empty, Row, Tabs} from "antd";
import {Bookmark, Check, Heart} from "lucide-react";
import {useAppSelector} from "../../store/hooks.ts";
import {FavoriteCard} from "../FavoriteCard/FavoriteCard.tsx";
import {WatchlistCard} from "../WatchlistCard/WatchlistCard.tsx";
import {WatchedCard} from "../WatchedCard/WatchedCard.tsx";

export const UserLists = () => {
    const movies = useAppSelector(state => state.userLists.userLists);

    const watchlist = movies.filter((movie) => movie.userList.watchlist);
    const watched = movies.filter((movie) => movie.userList.watched);
    const favorites = movies.filter((movie) => movie.userList.favorite);

    return (
        <div>
            <Tabs
                defaultActiveKey="watchlist"
                className="custom-tabs"
                items={[
                    {
                        key: 'watchlist',
                        label: (
                            <span className="flex items-center gap-2">
                        <Bookmark className="w-4 h-4"/>
                        Хочу подивитися ({watchlist.length})
                      </span>
                        ),
                        children: (
                            <Row gutter={[20, 20]} className="mt-4">
                                {watchlist.length === 0 ? (
                                    <Col span={24}>
                                        <Empty
                                            description={<span className="text-slate-400">Ваш список порожній</span>}/>
                                    </Col>
                                ) : (
                                    watchlist.map((movie) => {
                                        if (!movie) return null;
                                        return (
                                            <WatchlistCard key={movie.id} movie={movie}/>
                                        )
                                    })
                                )}
                            </Row>
                        )
                    },
                    {
                        key: 'watched',
                        label: (
                            <span className="flex items-center gap-2">
                        <Check className="w-4 h-4"/>
                        Переглянуто ({watched.length})
                      </span>
                        ),
                        children: (
                            <Row gutter={[20, 20]} className="mt-4">
                                {watched.length === 0 ? (
                                    <Col span={24}>
                                        <Empty description={<span className="text-slate-400">У вас немає переглянутих фільмів</span>}/>
                                    </Col>
                                ) : (
                                    watched.map((movie) => {
                                        if (!movie) return null;
                                        return (
                                            <WatchedCard key={movie.id} movie={movie}/>
                                        )
                                    })
                                )}
                            </Row>
                        )
                    },
                    {
                        key: 'favorites',
                        label: (
                            <span className="flex items-center gap-2">
                        <Heart className="w-4 h-4 text-red-500"/>
                        Улюблене ({favorites.length})
                      </span>
                        ),
                        children: (
                            <Row gutter={[20, 20]} className="mt-4">
                                {favorites.length === 0 ? (
                                    <Col span={24}>
                                        <Empty
                                            description={<span
                                                className="text-slate-400">Список улюбленого порожній</span>}/>
                                    </Col>
                                ) : (
                                    favorites.map((movie) => {
                                        if (!movie) return null;
                                        return (
                                            <FavoriteCard key={movie.id} movie={movie}/>
                                        )
                                    })
                                )}
                            </Row>
                        )
                    }
                ]}
            />
        </div>
    );
};