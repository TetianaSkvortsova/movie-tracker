import {Col, Empty, Row, Tabs} from "antd";
import {Bookmark, Check, Heart} from "lucide-react";
import {useAppSelector} from "../../store/hooks.ts";
import {FavoriteCard} from "../FavoriteCard/FavoriteCard.tsx";
import {WatchlistCard} from "../WatchlistCard/WatchlistCard.tsx";
import {WatchedCard} from "../WatchedCard/WatchedCard.tsx";
import {selectFavorites, selectWatched, selectWatchlist} from "../../store/selectors/selectUserLists.ts";

export const UserLists = () => {

    const watchlist = useAppSelector(selectWatchlist);
    const watched = useAppSelector(selectWatched);
    const favorites = useAppSelector(selectFavorites);
    const tabs = [
        {key: 'watchlist', icon: <Bookmark className="w-4 h-4"/>, label: 'Хочу подивитися', empty: 'Ваш список порожній', movies: watchlist, Card: WatchlistCard},
        {key: 'watched', icon: <Check className="w-4 h-4"/>, label: 'Переглянуто', empty: 'У вас немає переглянутих фільмів', movies: watched, Card: WatchedCard},
        {key: 'favorites', icon: <Heart className="w-4 h-4 text-red-500"/>, label: 'Улюблене', empty: 'Список улюбленого порожній', movies: favorites, Card: FavoriteCard},
    ];



    return (
        <div>
            <Tabs
                defaultActiveKey="watchlist"
                className="custom-tabs"
                items={tabs.map(({key, icon, label, empty, movies, Card}) => ({
                    key,
                    label: <span className="flex items-center gap-2">{icon} {label} ({movies.length})</span>,
                    children: (
                        <Row gutter={[20, 20]} className="mt-4">
                            {movies.length === 0
                                ? <Col span={24}><Empty description={<span className="text-slate-400">{empty}</span>}/></Col>
                                : movies.map((movie) => <Card key={movie.id} movie={movie}/>)}
                        </Row>
                    ),
                }))}
            />
        </div>
    );
};