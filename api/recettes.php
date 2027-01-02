<?php

declare(strict_types=1);

use App\Database;
use App\Recette;
use App\RecetteRepository;

require_once __DIR__ . '/../vendor/autoload.php';

header('Content-Type: application/json; charset=utf-8');

try {
    $repository = new RecetteRepository(Database::connexion());
    $recettes = $repository->toutes();

    echo json_encode(
        array_map(fn (Recette $recette): array => $recette->toArray(), $recettes),
        JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR,
    );
} catch (Throwable) {
    http_response_code(500);
    echo json_encode(['erreur' => 'Recettes introuvables']);
}