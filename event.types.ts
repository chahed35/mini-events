export interface Event {
    id: number;
    title: string;
    date: string;
    club: string;
    seats: number;
}export interface Category {
    id: number;
    name: string;
    description?: string;
}