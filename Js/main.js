const elementsCliquables = document.querySelectorAll(".ingredients li, .etapes li");

elementsCliquables.forEach((element) => {
    element.addEventListener("click", () => {
        element.classList.toggle("fait");
    });
});

const portionsBase = 8;
let portions = 8;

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