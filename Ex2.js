// <!-- ### Consigne

// Vous avez une liste de joueurs :

// ```js
// const players = ["Alice", "Bob", "Charlie", "David", "Eve", "Frank"];
// ```

// ### Vous devez :

// - Mélanger aléatoirement la liste des joueurs
// - Générer des paires de matchs 1v1, sans doublon
// - Retourner un tableau de paires

// ### exemple attendu :

// ```js [
//   ["Charlie", "Alice"],
//   ["David", "Frank"],
//   ["Eve", "Bob"]
// ]
// ```

// ### bonus (obligatoire)

// Si le nombre de joueurs est impair, le dernier joueur est désigné comme exempt :

// ```js
// const players = ["Alice", "Bob", "Charlie", "David", "Eve"];
// ```

// ### Résultat possible :

// ```js [
//   ["Eve", "David"],
//   ["Alice", "Charlie"],
//   { exempt: "Bob" }
// ]
// ```

// ### Contraintes

// - Implémenter un vrai mélange aléatoire (type Fisher-Yates)
// - Ne pas utiliser de bibliothèque externe
// - Chaque joueur ne peut apparaître qu’une seule fois -->

function shuffle(array) {
    let currentIndex = array.length
    while (currentIndex != 0) {
        let randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
}
function manage(players) {
    console.log(players)
    

}

console.log(manage(["Alice", "Bob", "Charlie", "David", "Eve", "Frank"]))