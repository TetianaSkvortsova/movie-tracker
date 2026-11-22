export type DetailsState = {
    posterPath: string | null;
    title: string;
    backdropPath: string;
    genres: string[];
    originalTitle: string;
    voteAverage: number;
    releaseDate: string;
    runtime: number;
    overview: string;
}

export interface MovieDetails {
    isOpen: boolean;
    movieId: number | null;
    details: DetailsState | null;
}