import { estFavori, basculerFavori } from "./favorites.js";
import { estRecettePersonnelle, supprimerRecettePersonnelle } from "./form.js";

let recetteActuelle = null;
let portions = 0;

const affichagePortions = document.querySelector("#nb-portions");
const boutonMoins = document.querySelector("#portions-moins");
const boutonPlus = document.querySelector("#portions-plus");
const boutonFavori = document.querySelector("#bouton-favori");
const boutonSupprimer = document.querySelector("#bouton-supprimer");

const mettreAJourFavori = () => {
    const favori = estFavori(recetteActuelle.id);
    boutonFavori.classList.toggle("favori", favori);
    boutonFavori.setAttribute("aria-pressed", favori);
    boutonFavori.textContent = favori ? "★ Favori" : "☆ Ajouter aux favoris";
};

boutonFavori.addEventListener("click", () => {
    basculerFavori(recetteActuelle.id);
    mettreAJourFavori();
    window.dispatchEvent(new CustomEvent("favoris-change"));
});
boutonSupprimer.addEventListener("click", () => {
    if (!window.confirm(`Supprimer définitivement « ${recetteActuelle.titre} » ?`)) {
        return;
    }
    supprimerRecettePersonnelle(recetteActuelle.id);
    window.dispatchEvent(new CustomEvent("recette-supprimee", {
        detail: { id: recetteActuelle.id }
    }));
});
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

export const afficherRecette = (recette) => {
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
        if (ingredient.quantite === null) {
            li.textContent = ingredient.unite === ""
                ? ingredient.nom
                : `${ingredient.nom} : ${ingredient.unite}`;
        } else {
            li.innerHTML = `${ingredient.nom} : <span class="quantite" data-quantite="${ingredient.quantite}" data-unite="${ingredient.unite}">${ingredient.quantite}${ingredient.unite}</span>`;
        }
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
    boutonSupprimer.hidden = !estRecettePersonnelle(recette.id);
    mettreAJourFavori();
    mettreAJourPortions();
};