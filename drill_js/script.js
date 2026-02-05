// Utilitaire pour afficher les résultats dans l'interface
const log = (msg) => {
    const out = document.getElementById('output');
    if (typeof msg === 'object') {
        out.textContent = JSON.stringify(msg, null, 2);
    } else {
        out.textContent = msg;
    }
};

// Gestionnaire d'événement pour le bouton
document.getElementById('runBtn').addEventListener('click', () => {
    const choice = document.getElementById('exerciseSelect').value;
    document.getElementById('output').textContent = ""; // Reset

    switch (choice) {
        case "1":
            runExerciseOne();
            break;
        case "2":
            runExerciseTwo();
            break;
        case "3":
            runExerciseThree();
            break;
        case "4":
            runExerciseFour();
            break;
        case "5":
            runExerciseFive();
            break;
        case "6":
            runExerciseSix();
            break;
        case "7":
            runExerciseSeven()
            break;
        case "8":
            runExerciseEight()
            break;
        case "9":
            runExerciseNine();
            break;
        case "10":
            runExerciseTen();
            break;

    }
});

// --- EXERCICE 1: FUSION (SKELETON) ---
function runExerciseOne() {
    const defaults = { theme: 'light', notifications: true, display: "wide", theme: "light" };
    const userPref = { theme: 'dark', notifications: false };

    // TODO: Fusionner les deux objets. userPref doit écraser defaults.
    const finalSettings = {
        ...defaults,
        ...userPref
    };

    log({
        message: "Résultat de la fusion :",
        data: finalSettings
    });
}

// --- EXERCICE 2: IMMUTABILITÉ (SKELETON) ---
function runExerciseTwo() {
    const students = [
        { id: 101, name: "Alice", active: false },
        { id: 102, name: "Bob", active: false }
    ];

    // TODO: Utiliser .map() et le spread operator pour mettre Alice (101) active: true
    // SANS modifier l'array original 'students'.
    const updated = students.map(student => student.id === 101 ? { ...students, active: true } : students);

    log({
        original_Alice_Active: students[0].active,
        nouvelle_Alice_Active: updated[0]?.active
    });
}

// --- EXERCICE 3: REST & SPREAD (SKELETON) ---
function runExerciseThree() {
    // TODO: Modifier la signature pour utiliser le paramètre REST (...args)
    function calculateMax(...args) {
        // TODO: Utiliser Math.max() avec le SPREAD operator sur les arguments
        return Math.max(...args);
    }

    const result = calculateMax(12, 45, 7, 89, 23);
    log("La valeur maximale est : " + result);
}

function runExerciseFour() {
    const rawIds = [101, 102, 101, 105, 102, 108];

    // TODO: Utiliser l'objet 'Set' et le spread operator 
    // pour créer un tableau 'uniqueIds' sans doublons.
    const uniqueNumbers = new Set(rawIds);
    const uniqueIds = [...uniqueNumbers];

    log({ original: rawIds.length, unique: uniqueIds });
}


function runExerciseFive() {
    const userResponse = {
        id: 1,
        username: "prof_js",
        password: "123secret",
        email: "js@cegep.ca"
    };

    // On extrait 'password' dans sa propre variable
    // On ramasse TOUT LE RESTE dans l'objet 'publicProfile'
    const { password, ...publicProfile } = userResponse;

    log(publicProfile);
    // Résultat : { id: 1, username: "prof_js", email: "js@cegep.ca" }
}


function runExerciseSix() {
    const mapping = { a: "Alpha", b: "Bravo" };

    // TODO: Transformer 'mapping' en { Alpha: "a", Bravo: "b" }
    // Astuce: Object.entries() et reduce()
    const swapped = Object.entries(mapping).reduce((acc, [key, value]) => {
        acc[value] = key;
        return acc;
    }, {});

    log(swapped);
}

function runExerciseSeven() {
    const nested = [[1, 2], [3, 4], [5, 6]];

    // TODO: Utiliser le spread operator dans un reduce pour
    // obtenir un seul tableau [1, 2, 3, 4, 5, 6]
    const flattened = nested.reduce((acc, array) => [...acc, ...array], []);

    log(flattened);
}

function runExerciseEight() {
    const votes = ["JS", "Python", "JS", "C#", "JS", "Python", "JS"];

    // TODO: Trouver l'élément qui apparaît le plus de fois.
    // 1. Utiliser .reduce() pour créer un objet de fréquences { "JS": 4, "Python": 2, ... }
    // 2. Trouver la clé avec la valeur la plus haute.

    let winner = "";

    // Indice pour les étudiants : 
    // const counts = votes.reduce((acc, val) => { ... }, {});

    log({ votes: votes, result: "Le gagnant est : " + winner });
}


function runExerciseNine() {
    const products = [
        { name: "PC", cat: "Tech" },
        { name: "Apple", cat: "Food" },
        { name: "Monitor", cat: "Tech" }
    ];

    // TODO: Créer un objet : { Tech: ["PC", "Monitor"], Food: ["Apple"] }
    const grouped = {};

    log(grouped);
}

function runExerciseTen() {
    const nums = [2, 7, 11, 15];
    const target = 9;

    // TODO: Trouver les index des deux nombres dont la somme est égale à target.
    // Résultat attendu : [0, 1]
    let result = [];

    log(result);
}