const recette = {
    portionsBase: 8,
    ingredients: [
        { nom: "Chocolat noir", quantite: 200, unite: "g" },
        { nom: "Sucre", quantite: 150, unite: "g" },
        { nom: "Beurre", quantite: 200, unite: "g" },
        { nom: "Oeufs", quantite: 4, unite: "" },
        { nom: "Farine", quantite: 80, unite: "g" }
    ],
    etapes: [
        "Faire fondre le chocolat avec le beurre",
        "Mélanger le sucre, les oeufs et la farine",
        "Mélanger le tout pour faire une pate",
        "Mettre au four"
    ]
};

// Génération des ingrédients
const listeIngredients = document.querySelector("#liste-ingredients");

recette.ingredients.forEach((ingredient) => {
    const li = document.createElement("li");
    li.innerHTML = `${ingredient.nom} : <span class="quantite" data-quantite="${ingredient.quantite}" data-unite="${ingredient.unite}">${ingredient.quantite}${ingredient.unite}</span>`;
    listeIngredients.append(li);
});

// Génération des étapes
const listeEtapes = document.querySelector("#liste-etapes");

recette.etapes.forEach((etape) => {
    const li = document.createElement("li");
    li.textContent = etape;
    listeEtapes.append(li);
});

// Ingrédients et étapes cliquables
const elementsCliquables = document.querySelectorAll(".ingredients li, .etapes li");

elementsCliquables.forEach((element) => {
    element.addEventListener("click", () => {
        element.classList.toggle("fait");
    });
});

// Réglage des portions
const portionsBase = recette.portionsBase;
let portions = recette.portionsBase;

const affichagePortions = document.querySelector("#nb-portions");
const quantites = document.querySelectorAll(".quantite");
const boutonMoins = document.querySelector("#portions-moins");
const boutonPlus = document.querySelector("#portions-plus");

const mettreAJourPortions = () => {
    affichagePortions.textContent = portions;

    quantites.forEach((quantite) => {
        const base = Number(quantite.dataset.quantite);
        const valeur = base * portions / portionsBase;
        const affichee = quantite.dataset.unite === "g"
            ? Math.round(valeur)
            : valeur.toLocaleString("fr-BE", { maximumFractionDigits: 1 });
        quantite.textContent = `${affichee}${quantite.dataset.unite}`;
    });

    boutonMoins.disabled = portions <= 2;
    boutonPlus.disabled = portions >= 16;
};

boutonMoins.addEventListener("click", () => {
    portions--;
    mettreAJourPortions();
});

boutonPlus.addEventListener("click", () => {
    portions++;
    mettreAJourPortions();
});