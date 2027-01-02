CREATE TABLE IF NOT EXISTS recettes (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    titre VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    image VARCHAR(255) NOT NULL,
    image_alt VARCHAR(255) NOT NULL,
    difficulte VARCHAR(50) NOT NULL,
    preparation VARCHAR(50) NOT NULL,
    cuisson VARCHAR(50) NOT NULL,
    temps_total VARCHAR(50) NOT NULL,
    portions_base INT UNSIGNED NOT NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS ingredients (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    recette_id INT UNSIGNED NOT NULL,
    position INT UNSIGNED NOT NULL,
    nom VARCHAR(255) NOT NULL,
    quantite DECIMAL(10, 2) NULL,
    unite VARCHAR(50) NOT NULL DEFAULT '',
    CONSTRAINT fk_ingredients_recette
        FOREIGN KEY (recette_id) REFERENCES recettes (id)
        ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS etapes (
    id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    recette_id INT UNSIGNED NOT NULL,
    position INT UNSIGNED NOT NULL,
    texte TEXT NOT NULL,
    CONSTRAINT fk_etapes_recette
        FOREIGN KEY (recette_id) REFERENCES recettes (id)
        ON DELETE CASCADE
) ENGINE=InnoDB;