// Exercice 1: Tableaux simples
//Crée un tableau `nombres` qui contient [10, 20, 30]

let nombres: number[] = [10, 20, 30];

// Ajoute le nombre 40 au tableau
nombres.push(40);
console.log("Après ajout de 40:", nombres);

// Essaie d’ajouter une chaîne `"cinquante"`
//nombres.push("cinquante"); erreur de typage

// Parcours le tableau et affiche chaque valeur au carré
console.log("Carrés des nombres:");
for (let nombre of nombres) {
    console.log(nombre * nombre);
}

