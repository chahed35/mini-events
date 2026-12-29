
async function chargerUtilisateurs() {

    try {
        const reponse = await fetch("https://jsonplaceholder.typicode.com/userz");

        if (!reponse.ok) {
            throw new Error("Erreur HTTP : " + reponse.status);
        }

        const utilisateurs = await reponse.json();

        console.log("Liste des utilisateurs :");

        utilisateurs.forEach((utilisateur) => {
            console.log(utilisateur.name);
        });

    } catch (erreur) {
        console.log("Une erreur est survenue :", erreur.message);
    }

}

chargerUtilisateurs();
