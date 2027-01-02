<?php

declare(strict_types=1);

use App\Database;
use App\Recette;

require_once __DIR__ . '/../vendor/autoload.php';

$pdo = Database::connexion();

$pdo->exec(file_get_contents(__DIR__ . '/../database/schema.sql'));

$contenu = file_get_contents(__DIR__ . '/../data/recettes.json');
$donnees = json_decode($contenu, true, flags: JSON_THROW_ON_ERROR);
$recettes = array_map(Recette::fromArray(...), $donnees);

$pdo->beginTransaction();

try {
    $pdo->exec('DELETE FROM recettes');

    $insertRecette = $pdo->prepare(
        'INSERT INTO recettes
            (id, titre, description, image, image_alt, difficulte,
             preparation, cuisson, temps_total, portions_base)
         VALUES
            (:id, :titre, :description, :image, :image_alt, :difficulte,
             :preparation, :cuisson, :temps_total, :portions_base)'
    );
    $insertIngredient = $pdo->prepare(
        'INSERT INTO ingredients (recette_id, position, nom, quantite, unite)
         VALUES (:recette_id, :position, :nom, :quantite, :unite)'
    );
    $insertEtape = $pdo->prepare(
        'INSERT INTO etapes (recette_id, position, texte)
         VALUES (:recette_id, :position, :texte)'
    );

    foreach ($recettes as $recette) {
        $insertRecette->execute([
            'id' => $recette->id,
            'titre' => $recette->titre,
            'description' => $recette->description,
            'image' => $recette->image,
            'image_alt' => $recette->imageAlt,
            'difficulte' => $recette->difficulte,
            'preparation' => $recette->preparation,
            'cuisson' => $recette->cuisson,
            'temps_total' => $recette->tempsTotal,
            'portions_base' => $recette->portionsBase,
        ]);

        foreach ($recette->ingredients as $position => $ingredient) {
            $insertIngredient->execute([
                'recette_id' => $recette->id,
                'position' => $position,
                'nom' => $ingredient->nom,
                'quantite' => $ingredient->quantite,
                'unite' => $ingredient->unite,
            ]);
        }

        foreach ($recette->etapes as $position => $texte) {
            $insertEtape->execute([
                'recette_id' => $recette->id,
                'position' => $position,
                'texte' => $texte,
            ]);
        }
    }

    $pdo->commit();
    echo count($recettes) . " recettes importées.\n";
} catch (Throwable $erreur) {
    $pdo->rollBack();
    fwrite(STDERR, 'Import annulé : ' . $erreur->getMessage() . "\n");
    exit(1);
}