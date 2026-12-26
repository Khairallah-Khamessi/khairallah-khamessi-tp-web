const options = ["pierre", "feuille", "ciseaux"];
const scoreMax = 5;

let scoreJoueur = 0;
let scoreOrdi = 0;
let manche = 0;

const scoreJoueurEl = document.getElementById("scoreJoueur");
const scoreOrdiEl = document.getElementById("scoreOrdi");
const detailChoixEl = document.getElementById("detailChoix");
const resultatEl = document.getElementById("resultat");
const historiqueEl = document.getElementById("historique");

function choixOrdinateur() {
  let index = Math.floor(Math.random() * 3);
  return options[index];
}

function jouer(choixJoueur) {
  if (scoreJoueur >= scoreMax || scoreOrdi >= scoreMax) {
    resultatEl.textContent = "Partie terminée ! Cliquez sur Rejouer / Réinitialiser.";
    return;
  }

  let choixOrdi = choixOrdinateur();
  manche++;

  let issue = "";
  let texteIssue = "";

  if (choixJoueur === choixOrdi) {
    issue = "Égalité";
    texteIssue = "Égalité";
  } else if (
    (choixJoueur === "pierre" && choixOrdi === "ciseaux") ||
    (choixJoueur === "feuille" && choixOrdi === "pierre") ||
    (choixJoueur === "ciseaux" && choixOrdi === "feuille")
  ) {
    scoreJoueur++;
    issue = "Gagné";
    texteIssue = "Vous avez gagné cette manche";
  } else {
    scoreOrdi++;
    issue = "Perdu";
    texteIssue = "L'ordinateur a gagné cette manche";
  }

  scoreJoueurEl.textContent = scoreJoueur;
  scoreOrdiEl.textContent = scoreOrdi;
  detailChoixEl.textContent = "Vous : " + choixJoueur + " | Ordinateur : " + choixOrdi;

  resultatEl.classList.remove("flash");
  void resultatEl.offsetWidth;
  resultatEl.classList.add("flash");

  if (scoreJoueur === scoreMax) {
    resultatEl.textContent = "Victoire ! Vous avez atteint " + scoreMax + " points.";
  } else if (scoreOrdi === scoreMax) {
    resultatEl.textContent = "Défaite ! L'ordinateur a atteint " + scoreMax + " points.";
  } else {
    resultatEl.textContent = "Résultat : " + texteIssue;
  }

  historiqueEl.innerHTML =
    "<li>Manche " + manche + " : " + choixJoueur + " vs " + choixOrdi + " -> " + issue + "</li>" +
    historiqueEl.innerHTML;
}

function reinitialiser() {
  scoreJoueur = 0;
  scoreOrdi = 0;
  manche = 0;
  scoreJoueurEl.textContent = "0";
  scoreOrdiEl.textContent = "0";
  detailChoixEl.textContent = "Choisissez une option pour commencer.";
  resultatEl.textContent = "Résultat : -";
  historiqueEl.innerHTML = "";
}