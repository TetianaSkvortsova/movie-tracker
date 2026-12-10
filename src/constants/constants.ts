export const LIST_MESSAGES = {
    favorite : {
        add: 'Додано в «Улюблене» ❤️',
        delete: 'Вилучено зі списку «Улюблене»'
    },
    watchlist : {
        add: 'Додано в «Хочу подивитися»',
        delete: 'Вилучено зі списку «Хочу подивитися»'
    },
    watched : {
        add: 'Позначено як «Переглянуто»',
        delete: 'Вилучено зі списку «Переглянуто»'
    },
} as const;

export const DEFAULT_ERROR_MESSAGE = 'Помилка завантаження';