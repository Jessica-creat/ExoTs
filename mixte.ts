//Exercice 2: Tableaux avec unions
//Crée un tableau mixte pouvant contenir des nombres ou des chaînes
let mixte: (number | string)[] = [];

//Ajoute-y : `1`, `"deux"`, `3`.
mixte.push(1);
mixte.push("deux");
mixte.push(3);

//Parcours le tableau et affiche :
//    - `"Nombre : X"` si l’élément est un nombre
//    - `"Texte : Y"` si c’est une chaîne.
console.log("Parcours du tableau mixte:");
for (let element of mixte) {
    if (typeof element === 'number') {
        console.log(`Nombre : ${element}`);
    } else if (typeof element === 'string') {
        console.log(`Texte : ${element}`);
    }
}