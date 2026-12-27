let recettes = [];
let recetteActuelle = null;
let portions = 0;

const affichagePortions = document.querySelector("#nb-portions");
const boutonMoins = document.querySelector("#portions-moins");
const boutonPlus = document.querySelector("#portions-plus");

const mettreAJourPortions = () => {
    affichagePortions.textContent = portions;

    document.querySelectorAll(".quantite").forEach((quantite) => {
        const base = Number(quantite.dataset.quantite);
        const valeur = base * portions / recetteActuelle.portionsBase;
        const affichee = quantite.dataset.unite === ""
            ? valeur.toLocaleString("fr-BE", { maximumFractionDigits: 1 })
            : Math.round(valeur);
        quantite.textContent = `${affichee}${quantite.dataset.unite}`;
    });

    boutonMoins.disabled = portions <= 2;
    boutonPlus.disabled = portions >= recetteActuelle.portionsBase * 2;
};

boutonMoins.addEventListener("click", () => {
    portions--;
    mettreAJourPortions();
});

boutonPlus.addEventListener("click", () => {
    portions++;
    mettreAJourPortions();
});

const afficherRecette = (recette) => {
    recetteActuelle = recette;
    portions = recette.portionsBase;

    document.title = recette.titre;
    document.querySelector("#titre-recette").textContent = recette.titre;
    document.querySelector("#description-recette").textContent = recette.description;

    const image = document.querySelector("#image-recette");
    image.src = recette.image;
    image.alt = recette.imageAlt;

    document.querySelector("#info-difficulte").textContent = recette.difficulte;
    document.querySelector("#info-preparation").textContent = recette.preparation;
    document.querySelector("#info-cuisson").textContent = recette.cuisson;
    document.querySelector("#info-temps-total").textContent = recette.tempsTotal;

    const listeIngredients = document.querySelector("#liste-ingredients");
    listeIngredients.innerHTML = "";

    recette.ingredients.forEach((ingredient) => {
        const li = document.createElement("li");
        li.innerHTML = `${ingredient.nom} : <span class="quantite" data-quantite="${ingredient.quantite}" data-unite="${ingredient.unite}">${ingredient.quantite}${ingredient.unite}</span>`;
        listeIngredients.append(li);
    });

    const listeEtapes = document.querySelector("#liste-etapes");
    listeEtapes.innerHTML = "";

    recette.etapes.forEach((etape) => {
        const li = document.createElement("li");
        li.textContent = etape;
        listeEtapes.append(li);
    });

    document.querySelectorAll(".ingredients li, .etapes li").forEach((element) => {
        element.addEventListener("click", () => {
            element.classList.toggle("fait");
        });
    });

    document.querySelectorAll("#navigation-recettes button").forEach((bouton) => {
        bouton.classList.toggle("actif", Number(bouton.dataset.id) === recette.id);
    });

    mettreAJourPortions();
};

const construireNavigation = () => {
    const navigation = document.querySelector("#navigation-recettes");

    recettes.forEach((recette) => {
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
const chargerRecettes = async () => {
    try {
        const reponse = await fetch("data/recettes.json");

        if (!reponse.ok) {
            throw new Error(`Erreur ${reponse.status}`);
        }

        recettes = await reponse.json();
        construireNavigation();
        afficherRecetteDepuisUrl();
    } catch (erreur) {
        console.error("Impossible de charger les recettes :", erreur);
    }
};

chargerRecettes();
window.addEventListener("popstate", afficherRecetteDepuisUrl);
const normaliser = (texte) =>
    texte.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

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