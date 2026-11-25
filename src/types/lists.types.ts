interface CardsType {
    id: number;
    title: string;
    posterPath: string;
}

export interface watchlistCard extends CardsType {
    releaseDate: string;
    genre: string[];
}

export type watchedCard = Omit<watchlistCard, "genre">  & {
    userRating: number;
}

export type favoriteCard = Omit<watchlistCard, "genre">;

export interface ListsState {
    watchlist: watchlistCard[];
    watched: watchedCard[];
    favorites: favoriteCard[];
}