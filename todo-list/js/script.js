let taches = JSON.parse(localStorage.getItem("mesTaches")) || [];
let filtre = "toutes";

const form = document.getElementById("formTache");
const input = document.getElementById("texteTache");
const liste = document.getElementById("liste");
const compteur = document.getElementById("compteur");

function sauvegarder() {
  localStorage.setItem("mesTaches", JSON.stringify(taches));
}

function changerFiltre(nouveauFiltre) {
  filtre = nouveauFiltre;
  afficher();
}

function ajouterTache(texte) {
  taches.push({ nom: texte, fait: false });
  sauvegarder();
  afficher();
}

function toggleTache(i) {
  taches[i].fait = !taches[i].fait;
  sauvegarder();
  afficher();
}

function modifierTache(i) {
  let nouveau = prompt("Modifier la tâche :", taches[i].nom);
  if (nouveau !== null && nouveau.trim() !== "") {
    taches[i].nom = nouveau.trim();
    sauvegarder();
    afficher();
  }
}

function supprimerTache(i) {
  taches.splice(i, 1);
  sauvegarder();
  afficher();
}

function afficher() {
  liste.innerHTML = "";
  let restantes = 0;

  for (let i = 0; i < taches.length; i++) {
    if (!taches[i].fait) {
      restantes++;
    }

    if (filtre === "actives" && taches[i].fait) continue;
    if (filtre === "terminees" && !taches[i].fait) continue;

    let classe = taches[i].fait ? "barre" : "";

    liste.innerHTML +=
      "<li>" +
        "<span class='" + classe + "' onclick='toggleTache(" + i + ")'>" + taches[i].nom + "</span>" +
        "<div>" +
          "<button onclick='modifierTache(" + i + ")'>Modifier</button> " +
          "<button onclick='supprimerTache(" + i + ")'>Supprimer</button>" +
        "</div>" +
      "</li>";
  }

  compteur.textContent = restantes + " tâche(s) restante(s)";
}

form.onsubmit = function (e) {
  e.preventDefault();
  let texte = input.value.trim();
  if (texte === "") return;
  ajouterTache(texte);
  input.value = "";
};

afficher();