export interface Genre {
    id: number;
    name: string;
}

export interface GenreState {
    genres: Genre[];
    loading: boolean;
    error: string | null;
}