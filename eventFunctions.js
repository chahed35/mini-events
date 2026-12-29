export function getGDSCEvents(events) {
    return events.filter(event => event.club === "GDSC");
}

export function getEventById(events, id) {
    return events.find(event => event.id === id);
}

export function getEventTitles(events) {
    return events.map(event => event.title);
}

export function getTotalSeats(events) {
    return events.reduce((sum, event) => sum + event.seats, 0);
}

export function sortEventsByDate(events) {
    return [...events].sort((a, b) => a.date.localeCompare(b.date));
}
export function searchEventByTitle(events, title){
    return events.filter(event => 
        event.title.toLowerCase().includes(title.toLowerCase())

    );
}