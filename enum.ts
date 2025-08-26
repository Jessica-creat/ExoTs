//Crée un `enum Niveau` avec les valeurs `Debutant`, `Intermediaire`, `Avance`.
enum Niveau {
    Debutant,     // 0
    Intermediaire, // 1
    Avance         // 2
}

// Déclare une variable `niveauActuel` de type `Niveau` et assigne-lui `Intermediaire`.
let niveauActuel: Niveau = Niveau.Intermediaire;

//Affiche sa valeur numérique.
console.log("Valeur numérique:", niveauActuel); 

//Affiche son libellé à partir de la valeur numérique.
console.log("Libellé:", Niveau[niveauActuel]);