//Écris une fonction `calculerStats(nombres: number[])` qui retourne un tuple `[min, max, moyenne]`.

  // * `min` = plus petit nombre du tableau
  // * `max` = plus grand nombre du tableau
  // * `moyenne` = moyenne arithmétique des nombres

  function calculerStatsComplete(nombres: number[]): [number, number, number] {
    if (nombres.length === 0) {
        return [0, 0, 0]; // Ou throw new Error()
    }
    
    let min = nombres[0];
    let max = nombres[0];
    let somme = 0;
    
    for (const num of nombres) {
        if (num < min) min = num;
        if (num > max) max = num;
        somme += num;
    }
    
    const moyenne = somme / nombres.length;
    return [min, max, moyenne];
}

//Appelle la fonction avec `[3, 7, 10, 2, 8]` et affiche les trois valeurs grâce à la **déstructuration**.
console.log("\nTests supplémentaires:");
const stats1 = calculerStatsComplete([3, 7, 10, 2, 8]);
console.log("Test 1:", stats1);

const stats2 = calculerStatsComplete([-5, 0, 15, 3]);
console.log("Test 2:", stats2);