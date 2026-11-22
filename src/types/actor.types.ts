export type Actor = {
    id: number | null,
    name: string,
    avatarPath: string,
    character: string,
}

export interface ActorsState {
    actors: Actor[];
}