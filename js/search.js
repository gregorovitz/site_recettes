import { estFavori } from "./favorites.js";

const normaliser = (texte) =>
    texte.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export const initialiserRecherche = (recettes) => {
    const champRecherche = document.querySelector("#recherche-recettes");
    const caseFavoris = document.querySelector("#favoris-seulement");

    const appliquerFiltres = () => {
        const recherche = normaliser(champRecherche.value.trim());
        let visibles = 0;

        document.querySelectorAll("#navigation-recettes button").forEach((bouton) => {
            const recette = recettes.find((recette) => recette.id === Number(bouton.dataset.id));

            const correspondTexte =
                normaliser(recette.titre).includes(recherche) ||
                recette.ingredients.some((ingredient) =>
                    normaliser(ingredient.nom).includes(recherche)
                );

            const correspondFavori = !caseFavoris.checked || estFavori(recette.id);

            const correspond = correspondTexte && correspondFavori;

            bouton.hidden = !correspond;
            if (correspond) {
                visibles++;
            }
        });

        document.querySelector("#aucun-resultat").hidden = visibles > 0;
    };

    champRecherche.addEventListener("input", appliquerFiltres);
    caseFavoris.addEventListener("change", appliquerFiltres);
    window.addEventListener("favoris-change", appliquerFiltres);
};