<?php

declare(strict_types=1);

namespace App;

use PDO;

final class Database
{
    public static function connexion(): PDO
    {
        $hote = getenv('DB_HOST') ?: '127.0.0.1';
        $base = getenv('DB_NAME') ?: 'site_recettes';
        $utilisateur = getenv('DB_USER') ?: 'root';
        $motDePasse = getenv('DB_PASSWORD') ?: '';

        return new PDO(
            "mysql:host={$hote};dbname={$base};charset=utf8mb4",
            $utilisateur,
            $motDePasse,
            [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ],
        );
    }
}