export interface BannerMovie {
    id: number;
    title: string;
    overview: string;
    posterPath: string;
    backdropPath: string;
    releaseDate: string;
    voteAverage: number;
}

export interface BannerState {
    bannerMovies: BannerMovie[];
    loading: boolean;
    error: string | null;
}