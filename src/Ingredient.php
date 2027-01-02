<?php

declare(strict_types=1);

namespace App;

final readonly class Ingredient
{
    public function __construct(
        public string $nom,
        public int|float|null $quantite,
        public string $unite,
    ) {
    }

    public static function fromArray(array $donnees): self
    {
        return new self(
            nom: $donnees['nom'],
            quantite: $donnees['quantite'],
            unite: $donnees['unite'],
        );
    }

    public function toArray(): array
    {
        return [
            'nom' => $this->nom,
            'quantite' => $this->quantite,
            'unite' => $this->unite,
        ];
    }
}