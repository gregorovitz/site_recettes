<?php

declare(strict_types=1);

use App\Recette;

require_once __DIR__ . '/../src/Ingredient.php';
require_once __DIR__ . '/../src/Recette.php';

header('Content-Type: application/json; charset=utf-8');

try {
    $contenu = file_get_contents(__DIR__ . '/../data/recettes.json');
    if ($contenu === false) {
        throw new RuntimeException('Recettes introuvables');
    }

    $donnees = json_decode($contenu, true, flags: JSON_THROW_ON_ERROR);
    $recettes = array_map(Recette::fromArray(...), $donnees);

    echo json_encode(
        array_map(fn (Recette $recette): array => $recette->toArray(), $recettes),
        JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR,
    );
} catch (Throwable) {
    http_response_code(500);
    echo json_encode(['erreur' => 'Recettes introuvables']);
}