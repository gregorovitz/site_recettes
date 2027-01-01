const CLE = "recettes-personnelles";

export const lireRecettesPersonnelles = () => {
    try {
        return JSON.parse(localStorage.getItem(CLE)) ?? [];
    } catch {
        return [];
    }
};

const enregistrerRecette = (recette) => {
    const recettes = [...lireRecettesPersonnelles(), recette];
    localStorage.setItem(CLE, JSON.stringify(recettes));
};
export const estRecettePersonnelle = (id) =>
    lireRecettesPersonnelles().some((recette) => recette.id === id);

export const supprimerRecettePersonnelle = (id) => {
    const recettes = lireRecettesPersonnelles().filter((recette) => recette.id !== id);
    localStorage.setItem(CLE, JSON.stringify(recettes));
};
export const initialiserFormulaire = (ajouterRecette) => {
    const formulaire = document.querySelector("#formulaire-recette");
    const message = document.querySelector("#message-formulaire");

    formulaire.addEventListener("submit", (evenement) => {
        evenement.preventDefault();
        message.textContent = "";

        const donnees = new FormData(formulaire);

        const ingredients = [];
        for (const ligne of donnees.get("ingredients").split("\n")) {
            if (ligne.trim() === "") {
                continue;
            }
            const [nom, quantite = "", unite = ""] = ligne.split(";").map((partie) => partie.trim());
            if (!nom || (quantite !== "" && !(Number(quantite) > 0))) {
                message.textContent = `⚠️ Ingrédient mal formé : « ${ligne} » — format attendu : nom;quantité;unité`;
                return;
            }
            ingredients.push({
                nom,
                quantite: quantite === "" ? null : Number(quantite),
                unite
            });
        }

        const etapes = donnees.get("etapes")
            .split("\n")
            .map((etape) => etape.trim())
            .filter((etape) => etape !== "");

        if (ingredients.length === 0 || etapes.length === 0) {
            message.textContent = "⚠️ Il faut au moins un ingrédient et une étape.";
            return;
        }

        const preparation = Number(donnees.get("preparation"));
        const cuisson = Number(donnees.get("cuisson"));

        const recette = {
            id: Date.now(),
            titre: donnees.get("titre").trim(),
            description: `"${donnees.get("description").trim()}"`,
            image: "img/gateau.jpg",
            imageAlt: donnees.get("titre").trim(),
            difficulte: donnees.get("difficulte"),
            preparation: `${preparation} min`,
            cuisson: `${cuisson} min`,
            tempsTotal: `${preparation + cuisson} min`,
            portionsBase: Number(donnees.get("portionsBase")),
            ingredients,
            etapes
        };

        enregistrerRecette(recette);
        ajouterRecette(recette);
        formulaire.reset();
        message.textContent = `✅ « ${recette.titre} » ajoutée à tes recettes.`;
    });
};