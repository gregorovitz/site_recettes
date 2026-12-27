const normaliser = (texte) =>
    texte.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export const initialiserRecherche = (recettes) => {
    document.querySelector("#recherche-recettes").addEventListener("input", (evenement) => {
        const recherche = normaliser(evenement.target.value.trim());
        let visibles = 0;

        document.querySelectorAll("#navigation-recettes button").forEach((bouton) => {
            const recette = recettes.find((recette) => recette.id === Number(bouton.dataset.id));

            const correspond =
                normaliser(recette.titre).includes(recherche) ||
                recette.ingredients.some((ingredient) =>
                    normaliser(ingredient.nom).includes(recherche)
                );

            bouton.hidden = !correspond;
            if (correspond) {
                visibles++;
            }
        });

        document.querySelector("#aucun-resultat").hidden = visibles > 0;
    });
};