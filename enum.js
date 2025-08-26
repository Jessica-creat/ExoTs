//Crée un `enum Niveau` avec les valeurs `Debutant`, `Intermediaire`, `Avance`.
var Niveau;
(function (Niveau) {
    Niveau[Niveau["Debutant"] = 0] = "Debutant";
    Niveau[Niveau["Intermediaire"] = 1] = "Intermediaire";
    Niveau[Niveau["Avance"] = 2] = "Avance"; // 2
})(Niveau || (Niveau = {}));
// Déclare une variable `niveauActuel` de type `Niveau` et assigne-lui `Intermediaire`.
var niveauActuel = Niveau.Intermediaire;
//Affiche sa valeur numérique.
console.log("Valeur numérique:", niveauActuel);
//Affiche son libellé à partir de la valeur numérique.
console.log("Libellé:", Niveau[niveauActuel]);
