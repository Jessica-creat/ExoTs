//Crée un `enum Statut` avec les valeurs `"TODO"`, `"EN_COURS"`, `"TERMINE"`.
var Statut;
(function (Statut) {
    Statut["TODO"] = "TODO";
    Statut["EN_COURS"] = "EN_COURS";
    Statut["TERMINE"] = "TERMINE";
})(Statut || (Statut = {}));
//Création d'une tâche
var tache = {
    titre: "Apprendre TypeScript",
    statut: Statut.TODO
};
console.log("Tâche initiale:", tache);
// Changement du statut
tache.statut = Statut.TERMINE;
//Affichage formaté
console.log("T\u00E2che: ".concat(tache.titre, " [").concat(tache.statut, "]"));
