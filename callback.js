function chargerEvenements(callback) {
    console.log("Début du chargement ...");
    const events = [
        "Workshop React",
        "Hackathon 2027",
        "Web Development"
    ];
    callback(events);
}
function afficherEvenements(events) {
    console.log("Liste des événements :");
    events.forEach(event => {
        console.log(event);
    });
}

chargerEvenements(afficherEvenements);