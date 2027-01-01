import type { Event } from "./event.types.js";
export function getGDSCEvents(events: Event[]): Event[] {
    return events.filter(event => event.club === "GDSC");
}
export function getEventById(events: Event[], id: number): Event | undefined {
    return events.find(event => event.id === id);
}
export function getEventTitles(events: Event[]): string[] {
    return events.map(event => event.title);
}
export function getTotalSeats(events: Event[]): number {
    return events.reduce((sum, event) => sum + event.seats, 0);
}
export function sortEventsByDate(events: Event[]): Event[] {
    return [...events].sort((a, b) => a.date.localeCompare(b.date));
}
export function searchEventByTitle(events: Event[], title: string): Event[] {
    return events.filter(event =>
        event.title.toLowerCase().includes(title.toLowerCase())
    );
}