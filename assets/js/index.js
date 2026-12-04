
const cases = document.querySelectorAll(".cell");

const spiderman = document.querySelector(".player");

const vies = document.querySelector("#lives");

const message = document.querySelector("#message");

const boutonRestart = document.querySelector("#restart");

let nombreVies = 3;

const plateau = document.querySelector(".board");

const victoire = document.querySelector("#victoire");

const boutonNiveauSuivant = document.querySelector("#niveauSuivant");

const endgame = document.querySelector("#endgame");

const boutonRejouer = document.querySelector("#rejouer");

let rotation = 0;
/* pour mod la valeur*/
let nombreDeDeplacements = 0;


/*pour changer de niv */
const nomNiveau = document.querySelector("#nomNiveau");

nomNiveau.innerText = "Niveau " + (niveauActuel + 1) + " · " + niveaux[niveauActuel].nom;



cases.forEach(function (caseActuelle, index) {

    caseActuelle.addEventListener("click", function () {
        
        const obstacle = caseActuelle.classList.contains("arrivee")
        ? null : caseActuelle.querySelector("img:not(.player):not(.toile)");

        const ancienneCase = spiderman.parentElement;

        /*pour que ça passe de case à case */
        const indexDepart = Array.from(cases).indexOf(ancienneCase);
        const ligneDepart = Math.floor(indexDepart / 8);
        const colonneDepart = indexDepart % 8;
        const ligneArrivee = Math.floor(index / 8);
        const colonneArrivee = index % 8;
    
        const distance = Math.abs(ligneDepart - ligneArrivee) + Math.abs(colonneDepart - colonneArrivee);


        if (distance !== 1) {
            return;
        }

        /*Quand y'a des obstacles */
        if (obstacle) {

            nombreVies--;

            vies.innerText = nombreVies;

            message.innerText = "Attention ! Tu as touché un obstacle !";
            message.style.display = "block";

            if (nombreVies === 0) {

                message.innerText = "Game Over ! Clique sur recommencer.";
            }

        }


        else {

            const ancienneCase = spiderman.parentElement;

            /*laisser des toiles à chaque dépalcement */
            const toile = document.createElement("img");
            toile.src = "assets/img/Toile d'araignée.png";
            toile.className = "toile";

            ancienneCase.appendChild(toile);

            caseActuelle.appendChild(spiderman); 

            nombreDeDeplacements++;
            
            if (niveauActuel >= 1 && nombreDeDeplacements % 2 === 0) {
                faireApparaitreVenom();
            }

            /*pour les victoires */
            if (caseActuelle.classList.contains("arrivee")) { // On vérifie si S-M est arrivé sur la case de MJ
                if (niveauActuel === 2) { // au niv 3, on affiche l'écran de victoire finale
                    endgame.style.display = "flex";
                } 
                
                else {     // message de victoire habituel
                    victoire.style.display = "block";
                }

}

            /*pour avancer de cases en cases */
            if (caseActuelle === cases[47]) {
                victoire.style.display = "block";
            }

            message.style.display = "none";

        }
         /*pour la rotation */
        if (index % 1 === 0 && index > 0) {
            rotation = rotation + 180;
            plateau.style.transform = "rotate(" + rotation + "deg)";
        }

    });

});


boutonRestart.onclick = function () {

    cases[0].append(spiderman);

    const toiles = document.querySelectorAll(".toile");

    /* effacement de toile quand le jeu recommenece */
    toiles.forEach(function (toile) {
        toile.remove();
    });

    /*nb de vie */
    nombreVies = 3;
    vies.innerText = nombreVies;

    message.style.display = "none";
        nombreDeDeplacements = 0;
        placerObstacles();

};

boutonNiveauSuivant.onclick = function () {
    if (niveauActuel >= niveaux.length - 1) return;
    niveauActuel++;
    boutonRestart.onclick();
    victoire.style.display = "none";
    nomNiveau.innerText = "Niveau " + (niveauActuel + 1) + " · " + niveaux[niveauActuel].nom;
};


// routes protégées : 1 = niveau 2, 2 = niveau 3 
const chemins = {
    1: [1, 9, 10, 11, 12, 13, 14, 15, 23, 31, 39],
    2: [1, 2, 3, 4, 5, 6, 7, 15, 14, 30, 31, 39]
};


function faireApparaitreVenom() {

    const casesLibres = []; //Une liste vide, qui recevra les cases où Venom peut apparaître.

    cases.forEach(function (cellule, numero) { //parcours des cases petit à petit

        const obstacle = cellule.querySelector("img:not(.player):not(.toile)"); //Ca cherche une image qui n'est ni un Spider-Man, ni une toile. Si aucun résultat n'est présent, alors la réponse est nulle.

        if (!obstacle && !cellule.classList.contains("arrivee") //pas d'obsatcle/arrivée
            && cellule !== spiderman.parentElement //
            && !chemins[niveauActuel].includes(numero)) {

            casesLibres.push(cellule); //ajt la case à la ligne
        }
    });

    if (casesLibres.length === 0) { //si aucune case libre
        return;
    }

    const positionAleatoire = Math.floor(Math.random() * casesLibres.length);

    const venom = document.createElement("img"); //creer l'image 
    venom.src = niveauActuel === 2 ? BOUFFON : "assets/img/venom2.png"; // niveau 3 : Bouffon Vert, sinon Venom venom.alt = "Venom";

    casesLibres[positionAleatoire].appendChild(venom);
}


function placerObstacles() {
    //la difficulté de niveau en niveau
    const niveau = niveaux[niveauActuel];

    document.querySelector("#numero").innerText = "Niveau " + (niveauActuel + 1) + " / 3";
    document.querySelector("#but").innerText = niveau.objectif;
    document.querySelector("#objectifNiveau").innerText = niveau.objectif;


    //ca efface les iamge sauf mj et spiderman
    cases.forEach(function (cellule) {
        if (!cellule.classList.contains("arrivee")) {
            cellule.querySelectorAll("img:not(.player)").forEach(img => img.remove());
        }
    });
    
    //obstacles du niveau
    const obstacles = niveaux[niveauActuel].obstacles;
    for (const image in obstacles) {
        obstacles[image].forEach(function (position) {
            const img = document.createElement("img");
            img.src = image;
            cases[position].appendChild(img);
        });
    }
}

placerObstacles();


boutonRejouer.onclick = function () {
    niveauActuel = 0;

    endgame.style.display = "none";
    victoire.style.display = "none"; // On cache le message de victoire classique

    nombreVies = 3; // On remet les vies à 3
    vies.innerText = nombreVies;

    cases[0].append(spiderman); // On remet Spider-Man sur la première case

    document.querySelectorAll(".toile").forEach(function (toile) { // On supprime toutes les toiles d'araignée
        toile.remove();
    });

    nombreDeDeplacements = 0; // On remet le compteur de déplacements à zéro

    rotation = 0; // On remet la rotation du plateau à zéro
    plateau.style.transform = "rotate(0deg)";

    message.style.display = "none";

    nomNiveau.innerText = "Niveau 1 · " + niveaux[0].nom;

    placerObstacles();
};