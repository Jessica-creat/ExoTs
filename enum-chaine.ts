//Crée un `enum Statut` avec les valeurs `"TODO"`, `"EN_COURS"`, `"TERMINE"`.
enum Statut {
    TODO = "TODO",
    EN_COURS = "EN_COURS",
    TERMINE = "TERMINE"
}

// Déclaration du type pour la tâche
interface Tache {
    titre: string;
    statut: Statut;
}

//Création d'une tâche
let tache: Tache = {
    titre: "Apprendre TypeScript",
    statut: Statut.TODO
};

console.log("Tâche initiale:", tache);

// Changement du statut
tache.statut = Statut.TERMINE;

//Affichage formaté
console.log(`Tâche: ${tache.titre} [${tache.statut}]`);