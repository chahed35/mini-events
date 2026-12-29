import { events } from "./events.js";

import {
    getGDSCEvents,
    getEventById,
    getEventTitles,
    getTotalSeats,
    sortEventsByDate,
    searchEventByTitle
} from "./eventFunctions.js";

// 1. Événements GDSC
console.log("Événements GDSC :");
console.log(getGDSCEvents(events));

// 2. Recherche par ID
console.log("Événement avec ID 3 :");
console.log(getEventById(events, 3));

// 3. Titres
console.log("Titres des événements :");
console.log(getEventTitles(events));

// 4. Total des places
console.log("Total des places :");
console.log(getTotalSeats(events));

// 5. Tri par date
console.log("Événements triés par date :");
console.log(sortEventsByDate(events));
//6.Recherche react 
console.log("Résultat de la recherche React :");
console.log(searchEventByTitle(events, "React"));