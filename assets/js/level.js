const FEU = "assets/img/fire.png";
const VENOM = "assets/img/venom.png";
const VENOM2 = "assets/img/venom2.png";
const BOUFFON = "assets/img/Norman Osborn - SPIDERMAN-Photoroom.png";

const niveaux = [
    {
        nom: "La ville",
        objectif: "SAUVE MJ !",
        difficulte: "Facile",
        rotations: 10,
        apparitionObstacles: true,
        obstacles: {
            [VENOM]: [17, 25, 30, 37, 38], //nb de cases ou ça se situe
            [VENOM2]: [2, 3, 4, 5, 21, 22, 24, 26, 32, 35, 36, 42, 44, 45], //nb de cases ou ça se situe
            [FEU]: [16, 34], //nb de cases ou ça se situe
            [BOUFFON]: [18, 27] //nb de cases ou ça se situe
        }
    },

    {
        nom: "Le territoire de Venom",
        objectif: "ÉCHAPPE À VENOM !",
        difficulte: "Moyenne",
        rotations: 20,
        apparitionObstacles: true,
        obstacles: {
            [VENOM2]: [2, 3, 4, 5, 8, 11, 21, 22, 24, 25, 36, 42, 44, 45, 17, 30, 37, 38] //nb de cases ou ça se situe
        }
    },
    {
        nom: "Le repaire du Bouffon Vert",
        objectif: "AFFRONTE LE BOUFFON VERT !",
        difficulte: "Difficile",
        rotations: 30,
        apparitionObstacles: false,
        obstacles: {
            [BOUFFON]: [10, 20, 23, 27, 41, 45, 24, 26, 2, 5, 25, 40, 44, 45, 33, 35], //nb de cases ou ça se situe
        }
    }
];

let niveauActuel = 0 ; 