// <!-- ## Exercice 1 – Analyse d'une chaîne compressée

// ### Consigne

// On vous donne une chaîne compressée sous la forme suivante :

// ```js
// const input = "a3b2c4a1";
// ```

// ### Cela signifie :

// - 3 fois la lettre a
// - 2 fois la lettre b
// - 4 fois la lettre c
// - 1 fois la lettre a

// ### Vous devez :

// Reconstituer la chaîne complète : "aaabbcccca"
// Retourner un objet contenant :
//   decompressed : la chaîne reconstruite
//   mostFrequent : la lettre la plus fréquente
//   uniqueLetters : le nombre de lettres différentes dans la chaîne -->

//const input = "a3b2c4a1";
function Decompress(input) {
    let result = ""
    let splitter = input.split("")
    console.log(splitter)
    for (i = 0; i < splitter.length; i++) {
            if (isNaN(splitter[i])) {
                temp_str = splitter[i]
                temp_num = splitter[i+1]
                result += temp_str.repeat(temp_num)
            }
    }
    return result
}

console.log(Decompress("a3b2c4a1"))

function mostFrequent(input) {
    const times = {}
    for (const char of input) {
        if (times[char] = times[char] ? times[char] + 1 : 1) {
            times[char] += 1
        } else {
            times[char] = 1
        }
    }
    let frequency = null
    let maximum_times = 0
    for (const char in times) {
        if (times[char] > maximum_times) {
            maximum_times = times[char]
            frequency = char
        }
    }
    return frequency
}

function uniqueLetters(input) {
    const count = {};
    for (const char of input) {
        count[char] = true;
    }
    return Object.keys(count).length;
}


console.log(mostFrequent(Decompress("a3b2c4a1")))
console.log(uniqueLetters(Decompress("a3b2c4a1")))
