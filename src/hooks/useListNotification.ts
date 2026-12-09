import type {MovieListType} from "../types/movie.types.ts";
import {App} from "antd";
import {LIST_MESSAGES} from "../constants/constants.ts";

export function useListNotification() {
    const {notification} = App.useApp();

    return (listType: MovieListType, isAdded: boolean) => {
        const actionKey = isAdded ? 'delete' : 'add';
        notification.info({title: LIST_MESSAGES[listType][actionKey]});
    };
}