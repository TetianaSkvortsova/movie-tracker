import type {Movie, UserList} from "./movie.types.ts";

export interface SavedCard extends Omit<Movie, 'voteAverage'> {
    rating?: number;
    comment?: string;
    userList: UserList;
}

export interface UserListsState {
    userLists: SavedCard[];
}

export interface ListCardProps {
    movie: SavedCard;
}