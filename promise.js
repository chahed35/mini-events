
const maPromise = new Promise((resolve, reject) => {

    const succes = true;

    if (succes) {
        resolve("Événements chargés avec succès !");
    } else {
        reject("Erreur lors du chargement !");
    }

});

async function chargerEvenements() {
    try {
        const resultat = await maPromise;
        console.log(resultat);
    } catch (erreur) {
        console.log(erreur);
    }
}

chargerEvenements();
