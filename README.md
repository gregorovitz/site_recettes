# Site de recettes

Petite application web de recettes, sans framework : les recettes vivent
dans un fichier JSON et l'interface est générée en JavaScript moderne.

**Site en ligne :** https://gregorovitz.github.io/site_recettes/

## Fonctionnalités

- Navigation entre les recettes, triée par ordre alphabétique
- URL partageable par recette (`?recette=3`) et bouton retour du navigateur géré
- Recherche en direct sur le titre et les ingrédients, accents et casse ignorés
- Filtre « favoris seulement », combinable à la recherche
- Favoris persistés en `localStorage`
- Réglage des portions : les quantités se recalculent
- Ingrédients et étapes cochables pendant la préparation
- Mode sombre : préférence système au premier passage, choix retenu,
  sans flash au rechargement

## Techniques utilisées

- **HTML sémantique** : `main`, `article`, `section`, listes de définitions
- **CSS moderne** : variables, Grid, Flexbox, unités `rem`,
  `box-sizing`, transitions, `prefers-reduced-motion`
- **JavaScript moderne** : modules ES (`import`/`export`), `fetch`
  en `async`/`await`, `toSorted`, `localeCompare`, `localStorage`,
  événements personnalisés
- **Données** : `data/recettes.json`, chargé au démarrage —
  ajouter une recette ne demande aucun changement de code

## Structure du projet

```text
index.html          Page unique, squelette de l'interface
css/my_css.css      Styles et thèmes (clair / sombre)
js/main.js          Navigation, URL, chargement des données
js/display.js       Affichage d'une recette et réglage des portions
js/search.js        Recherche et filtres
js/favorites.js     Favoris en localStorage
js/theme.js         Mode sombre
data/recettes.json  Les recettes
img/                Photos des recettes
```

## Lancer en local

Le site charge ses données avec `fetch`, il faut donc un serveur local
(par exemple l'extension Live Server de VS Code) : l'ouverture directe
du fichier en `file://` est bloquée par le navigateur.

## Historique

Projet repris d'une page de 2021 (une recette en dur, `float` et tables),
modernisé pas à pas en décembre 2026 : CSS moderne, HTML sémantique,
JavaScript moderne, données JSON, modules, favoris, mode sombre.
Chaque étape est passée par une branche et une pull request.