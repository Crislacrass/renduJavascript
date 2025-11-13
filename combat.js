//CRÉATION DES PERSONNAGES

let combattant1 = {
  nom: "Venom",
  pointsDeVie: 50,
  attaque: 10,
  precision: 0.7
};

let combattant2 = {
  nom: "HelloKitty",
  pointsDeVie: 45,
  attaque: 12,
  precision: 0.6
};


//CREATION DE LA FONCTION PRECISION

function precision(combattant) {
     if (Math.random < combattant.precision) {
    return true;
  } else {
    return false;
}
}


//CREATION DE LA FONCTION ATTAQUER

function attaquer(attaquant, defenseur) {
  if (precision(attaquant)) {
    defenseur.pointsDeVie = defenseur.pointsDeVie-attaquant.attaque;
    console.log(attaquant.nom + "touche" + defenseur.nom + "et inflige" + attaquant.attaque + "dégâts");
  } else {
    console.log(attaquant.nom + "rate son attaque");
  }
}


//SIMULATION DE COMBAT

console.log("Début du combat entre " + combattant1.nom + " et " + combattant2.nom + " !");

while (combattant1.pointsDeVie > 0 && combattant2.pointsDeVie > 0) {
  attaquer(combattant1, combattant2);
  if (combattant2.pointsDeVie <= 0) {
    console.log(combattant2.nom + "est vaincu");
    break;
  }

  attaquer(combattant2, combattant1);
  if (combattant1.pointsDeVie <= 0) {
    console.log(combattant1.nom + "est vaincu");
    break;
  }
}