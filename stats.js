//Écris une fonction `calculerStats(nombres: number[])` qui retourne un tuple `[min, max, moyenne]`.
// * `min` = plus petit nombre du tableau
// * `max` = plus grand nombre du tableau
// * `moyenne` = moyenne arithmétique des nombres
function calculerStatsComplete(nombres) {
    if (nombres.length === 0) {
        return [0, 0, 0]; // Ou throw new Error()
    }
    var min = nombres[0];
    var max = nombres[0];
    var somme = 0;
    for (var _i = 0, nombres_1 = nombres; _i < nombres_1.length; _i++) {
        var num = nombres_1[_i];
        if (num < min)
            min = num;
        if (num > max)
            max = num;
        somme += num;
    }
    var moyenne = somme / nombres.length;
    return [min, max, moyenne];
}
//Appelle la fonction avec `[3, 7, 10, 2, 8]` et affiche les trois valeurs grâce à la **déstructuration**.
console.log("\nTests supplémentaires:");
var stats1 = calculerStatsComplete([3, 7, 10, 2, 8]);
console.log("Test 1:", stats1);
var stats2 = calculerStatsComplete([-5, 0, 15, 3]);
console.log("Test 2:", stats2);
