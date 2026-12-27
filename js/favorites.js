const CLE = "recettes-favorites";

export const lireFavoris = () => {
    try {
        return JSON.parse(localStorage.getItem(CLE)) ?? [];
    } catch {
        return [];
    }
};

export const estFavori = (id) => lireFavoris().includes(id);

export const basculerFavori = (id) => {
    const favoris = lireFavoris();
    const nouveaux = favoris.includes(id)
        ? favoris.filter((favori) => favori !== id)
        : [...favoris, id];
    localStorage.setItem(CLE, JSON.stringify(nouveaux));
    return nouveaux.includes(id);
};
