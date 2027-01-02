<?php

declare(strict_types=1);

namespace App;

final readonly class Recette
{
    /**
     * @param Ingredient[] $ingredients
     * @param string[] $etapes
     */
    public function __construct(
        public int $id,
        public string $titre,
        public string $description,
        public string $image,
        public string $imageAlt,
        public string $difficulte,
        public string $preparation,
        public string $cuisson,
        public string $tempsTotal,
        public int $portionsBase,
        public array $ingredients,
        public array $etapes,
    ) {
    }

    public static function fromArray(array $donnees): self
    {
        return new self(
            id: $donnees['id'],
            titre: $donnees['titre'],
            description: $donnees['description'],
            image: $donnees['image'],
            imageAlt: $donnees['imageAlt'],
            difficulte: $donnees['difficulte'],
            preparation: $donnees['preparation'],
            cuisson: $donnees['cuisson'],
            tempsTotal: $donnees['tempsTotal'],
            portionsBase: $donnees['portionsBase'],
            ingredients: array_map(
                Ingredient::fromArray(...),
                $donnees['ingredients'],
            ),
            etapes: $donnees['etapes'],
        );
    }

    public function toArray(): array
    {
        return [
            'id' => $this->id,
            'titre' => $this->titre,
            'description' => $this->description,
            'image' => $this->image,
            'imageAlt' => $this->imageAlt,
            'difficulte' => $this->difficulte,
            'preparation' => $this->preparation,
            'cuisson' => $this->cuisson,
            'tempsTotal' => $this->tempsTotal,
            'portionsBase' => $this->portionsBase,
            'ingredients' => array_map(
                fn (Ingredient $ingredient): array => $ingredient->toArray(),
                $this->ingredients,
            ),
            'etapes' => $this->etapes,
        ];
    }
}