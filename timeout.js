console.log("Début du programme ");
const events = [
    "Workshop React",
    "Hackathon 2027",
    "Web Development"
];
setTimeout(() => {
   console.log("Liste des événements :");

    events.forEach(event => {
        console.log(event);
    });
},3000);
console.log("Fin du programme ");