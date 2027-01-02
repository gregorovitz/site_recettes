<?php

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

$chemin = __DIR__ . '/../data/recettes.json';
$contenu = file_get_contents($chemin);

if ($contenu === false) {
    http_response_code(500);
    echo json_encode(['erreur' => 'Recettes introuvables']);
    exit;
}

echo $contenu;