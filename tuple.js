//Déclare un tuple `utilisateur` composé de :
// - un `id` (number)
// - un `nom` (string)
// - un `actif` (boolean).
var utilisateur;
// Assigne-lui la valeur `[1, "Alice", true]`.
utilisateur = [1, "Alice", true];
console.log("Tuple initial:", utilisateur);
//Essaye de changer l’ordre des valeurs → que constate-t-on ?
//utilisateur = ["Alice", 1, true];Erreur de compilation
//utilisateur = [true, 1, "Alice"];""
//Crée une fonction `afficherUtilisateur` qui prend ce tuple en paramètre et affiche : 
//  `ID: 1, Nom: Alice, Actif: true`.
function afficherUtilisateur(user) {
    console.log("ID: ".concat(user[0], ", Nom: ").concat(user[1], ", Actif: ").concat(user[2]));
}
afficherUtilisateur(utilisateur);
