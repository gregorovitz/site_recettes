const CLE = "theme";

export const initialiserTheme = () => {
    const bouton = document.querySelector("#bouton-theme");

    const appliquer = (theme) => {
        document.documentElement.dataset.theme = theme;
        const sombre = theme === "sombre";
        bouton.setAttribute("aria-pressed", sombre);
        bouton.textContent = sombre ? "☀️ Mode clair" : "🌙 Mode sombre";
    };

    const themeEnregistre = localStorage.getItem(CLE);
    const themeSysteme = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "sombre"
        : "clair";

    appliquer(themeEnregistre ?? themeSysteme);

    bouton.addEventListener("click", () => {
        const nouveau = document.documentElement.dataset.theme === "sombre"
            ? "clair"
            : "sombre";
        localStorage.setItem(CLE, nouveau);
        appliquer(nouveau);
    });
};