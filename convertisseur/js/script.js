const unitesParCategorie = {
  longueur: ["m", "km", "cm"],
  masse: ["kg", "g", "lb"],
  temperature: ["C", "F", "K"]
};

const facteurs = {
  m: 1,
  km: 1000,
  cm: 0.01,
  kg: 1,
  g: 0.001,
  lb: 0.453592
};

const categorie = document.getElementById("categorie");
const valeur = document.getElementById("valeur");
const uniteDepart = document.getElementById("uniteDepart");
const uniteArrivee = document.getElementById("uniteArrivee");
const btnInverser = document.getElementById("btnInverser");
const resultat = document.getElementById("resultat");

function remplirUnites() {
  const liste = unitesParCategorie[categorie.value];
  uniteDepart.innerHTML = "";
  uniteArrivee.innerHTML = "";

  for (let i = 0; i < liste.length; i++) {
    uniteDepart.innerHTML += "<option value='" + liste[i] + "'>" + liste[i] + "</option>";
    uniteArrivee.innerHTML += "<option value='" + liste[i] + "'>" + liste[i] + "</option>";
  }

  if (liste.length > 1) {
    uniteArrivee.value = liste[1];
  }

  convertir();
}

function convertirTemperature(val, de, vers) {
  let celsius;

  if (de === "C") celsius = val;
  if (de === "F") celsius = (val - 32) * 5 / 9;
  if (de === "K") celsius = val - 273.15;

  if (vers === "C") return celsius;
  if (vers === "F") return celsius * 9 / 5 + 32;
  if (vers === "K") return celsius + 273.15;
}

function convertir() {
  const txt = valeur.value.trim().replace(",", ".");
  resultat.className = "";

  if (txt === "") {
    resultat.textContent = "Erreur : veuillez saisir une valeur.";
    resultat.className = "erreur";
    return;
  }

  const val = Number(txt);
  if (isNaN(val)) {
    resultat.textContent = "Erreur : la valeur doit être numérique.";
    resultat.className = "erreur";
    return;
  }

  const de = uniteDepart.value;
  const vers = uniteArrivee.value;
  let res;

  if (categorie.value === "temperature") {
    res = convertirTemperature(val, de, vers);
  } else {
    const enBase = val * facteurs[de];
    res = enBase / facteurs[vers];
  }

  const arrondi = Math.round(res * 100) / 100;
  resultat.textContent = "Résultat : " + arrondi + " " + vers;
}

categorie.onchange = remplirUnites;
valeur.oninput = convertir;
uniteDepart.onchange = convertir;
uniteArrivee.onchange = convertir;

btnInverser.onclick = function () {
  const temp = uniteDepart.value;
  uniteDepart.value = uniteArrivee.value;
  uniteArrivee.value = temp;
  convertir();
};

remplirUnites();