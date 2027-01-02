import { initialiserRecherche } from "./search.js";
import { afficherRecette } from "./display.js";
import { initialiserTheme } from "./theme.js";
import { initialiserFormulaire, lireRecettesPersonnelles } from "./form.js";
let recettes = [];

const construireNavigation = () => {
    const navigation = document.querySelector("#navigation-recettes");
    navigation.innerHTML = "";
    const recettesTriees = recettes.toSorted((a, b) =>
        a.titre.localeCompare(b.titre, "fr")
    );

    recettesTriees.forEach((recette) => {
        const bouton = document.createElement("button");
        bouton.type = "button";
        bouton.textContent = recette.titre;
        bouton.dataset.id = recette.id;
        bouton.addEventListener("click", () => {
            afficherRecette(recette);
            history.pushState(null, "", `?recette=${recette.id}`);
        });
        navigation.append(bouton);
    });
};
const afficherRecetteDepuisUrl = () => {
    if (recettes.length === 0) {
        return;
    }

    const parametres = new URLSearchParams(window.location.search);
    const idDemande = Number(parametres.get("recette"));
    const recette = recettes.find((recette) => recette.id === idDemande) ?? recettes[0];

    afficherRecette(recette);
};
const recupererRecettes = async () => {
    for (const source of ["api/recettes.php", "data/recettes.json"]) {
        try {
            const reponse = await fetch(source);

            if (!reponse.ok) {
                continue;
            }

            const donnees = await reponse.json();
            if (Array.isArray(donnees)) {
                console.info(`Recettes chargées depuis ${source}`);
                return donnees;
            }
        } catch {
            // Source indisponible, on essaie la suivante.
        }
    }
    throw new Error("Aucune source de recettes disponible");
};

const chargerRecettes = async () => {
    try {
        recettes = [...(await recupererRecettes()), ...lireRecettesPersonnelles()];
        construireNavigation();
        initialiserRecherche(recettes);
        afficherRecetteDepuisUrl();
    } catch (erreur) {
        console.error("Impossible de charger les recettes :", erreur);
    }
};
initialiserFormulaire((recette) => {
    recettes.push(recette);
    construireNavigation();
    afficherRecette(recette);
    history.pushState(null, "", `?recette=${recette.id}`);
});
initialiserTheme();
chargerRecettes();
window.addEventListener("popstate", afficherRecetteDepuisUrl);
window.addEventListener("recette-supprimee", (evenement) => {
    recettes = recettes.filter((recette) => recette.id !== evenement.detail.id);
    construireNavigation();
    afficherRecette(recettes[0]);
    history.pushState(null, "", `?recette=${recettes[0].id}`);
});