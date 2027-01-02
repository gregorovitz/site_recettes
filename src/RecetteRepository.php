<?php

declare(strict_types=1);

namespace App;

use PDO;

final readonly class RecetteRepository
{
    public function __construct(
        private PDO $pdo,
    ) {
    }

    /**
     * @return Recette[]
     */
    public function toutes(): array
    {
        $lignes = $this->pdo
            ->query('SELECT * FROM recettes ORDER BY id')
            ->fetchAll();

        $ingredientsParRecette = $this->ingredientsParRecette();
        $etapesParRecette = $this->etapesParRecette();

        return array_map(
            fn (array $ligne): Recette => new Recette(
                id: (int) $ligne['id'],
                titre: $ligne['titre'],
                description: $ligne['description'],
                image: $ligne['image'],
                imageAlt: $ligne['image_alt'],
                difficulte: $ligne['difficulte'],
                preparation: $ligne['preparation'],
                cuisson: $ligne['cuisson'],
                tempsTotal: $ligne['temps_total'],
                portionsBase: (int) $ligne['portions_base'],
                ingredients: $ingredientsParRecette[(int) $ligne['id']] ?? [],
                etapes: $etapesParRecette[(int) $ligne['id']] ?? [],
            ),
            $lignes,
        );
    }

    /**
     * @return array<int, Ingredient[]>
     */
    private function ingredientsParRecette(): array
    {
        $lignes = $this->pdo
            ->query('SELECT * FROM ingredients ORDER BY recette_id, position')
            ->fetchAll();

        $parRecette = [];
        foreach ($lignes as $ligne) {
            $parRecette[(int) $ligne['recette_id']][] = new Ingredient(
                nom: $ligne['nom'],
                quantite: $ligne['quantite'] === null
                    ? null
                    : (float) $ligne['quantite'],
                unite: $ligne['unite'],
            );
        }

        return $parRecette;
    }

    /**
     * @return array<int, string[]>
     */
    private function etapesParRecette(): array
    {
        $lignes = $this->pdo
            ->query('SELECT * FROM etapes ORDER BY recette_id, position')
            ->fetchAll();

        $parRecette = [];
        foreach ($lignes as $ligne) {
            $parRecette[(int) $ligne['recette_id']][] = $ligne['texte'];
        }

        return $parRecette;
    }
}