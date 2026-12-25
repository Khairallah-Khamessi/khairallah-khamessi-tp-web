function alphaNum(ch) {
  ch = ch.toUpperCase();
  for (let i = 0; i < ch.length; i++) {
    if (!(ch[i] >= "A" && ch[i] <= "Z") && !(ch[i] >= "0" && ch[i] <= "9")) {
      return false;
    }
  }
  return true;
}

const btnMenu = document.getElementById("btnMenu");
const navMenu = document.getElementById("navMenu");
const formRes = document.getElementById("formRes");
const msgRes = document.getElementById("msgRes");
const eventRes = document.getElementById("eventRes");
const blocAutreEvent = document.getElementById("blocAutreEvent");

btnMenu.onclick = function () {
  navMenu.classList.toggle("open");
};

eventRes.onchange = function () {
  if (eventRes.value === "autre") {
    blocAutreEvent.style.display = "block";
  } else {
    blocAutreEvent.style.display = "none";
    document.getElementById("autreEventRes").value = "";
  }
};

const filtreBtns = document.querySelectorAll(".filtre-btn");
const plats = document.querySelectorAll(".plat");

for (let i = 0; i < filtreBtns.length; i++) {
  filtreBtns[i].onclick = function () {
    const type = filtreBtns[i].getAttribute("data-type");
    for (let j = 0; j < plats.length; j++) {
      if (type === "tous" || plats[j].getAttribute("data-type") === type) {
        plats[j].style.display = "block";
      } else {
        plats[j].style.display = "none";
      }
    }
  };
}

formRes.onsubmit = function (event) {
  event.preventDefault();

  const nom = document.getElementById("nomRes").value.trim();
  const debut = document.getElementById("dateDebutRes").value;
  const fin = document.getElementById("dateFinRes").value;
  const personnes = Number(document.getElementById("persRes").value);
  const choixEvent = eventRes.value;
  const autreEvent = document.getElementById("autreEventRes").value.trim();

  if (nom === "" || debut === "" || fin === "") {
    msgRes.textContent = "Remplissez le nom, le début et la fin.";
    return;
  }

  if (!alphaNum(nom)) {
    msgRes.textContent = "Nom : lettres et chiffres uniquement (sans espace).";
    return;
  }

  if (fin <= debut) {
    msgRes.textContent = "La fin doit être après le début.";
    return;
  }

  if (personnes < 1 || personnes > 20) {
    msgRes.textContent = "Nombre de personnes entre 1 et 20.";
    return;
  }

  let texteEvent = "Aucun événement";
  if (choixEvent === "autre") {
    if (autreEvent === "") {
      msgRes.textContent = "Précisez l'événement.";
      return;
    }
    if (!alphaNum(autreEvent)) {
      msgRes.textContent = "Événement : lettres et chiffres uniquement.";
      return;
    }
    texteEvent = autreEvent;
  } else if (choixEvent !== "aucun") {
    texteEvent = choixEvent;
  }

  msgRes.textContent ="Réservation chez Bou. pour " +nom +" (" +personnes +" pers.) du " +debut +" au " +fin +" - " +texteEvent;

  formRes.reset();
  blocAutreEvent.style.display = "none";
};