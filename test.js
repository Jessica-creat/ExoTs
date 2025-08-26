//Crée un tableau `nombres` qui contient [10, 20, 30]
var nombres = [10, 20, 30];
// Ajoute le nombre 40 au tableau
nombres.push(40);
console.log("Après ajout de 40:", nombres);
// Essaie d’ajouter une chaîne `"cinquante"`
//nombres.push("cinquante"); erreur de typage
// Parcours le tableau et affiche chaque valeur au carré
console.log("Carrés des nombres:");
for (var _i = 0, nombres_1 = nombres; _i < nombres_1.length; _i++) {
    var nombre = nombres_1[_i];
    console.log(nombre * nombre);
}
