function alphaNum(ch) {
  ch = ch.toUpperCase();
  for (let i = 0; i < ch.length; i++) {
    if (!(ch[i] >= "A" && ch[i] <= "Z") && !(ch[i] >= "0" && ch[i] <= "9")) {
      return false;
    }
  }
  return true;
}

function estTelValide(tel) {
  if (tel.length !== 8) {
    return false;
  }
  for (let i = 0; i < tel.length; i++) {
    if (!(tel[i] >= "0" && tel[i] <= "9")) {
      return false;
    }
  }
  return true;
}

const btnTheme = document.getElementById("btnTheme");
const btnTop = document.getElementById("btnTop");
const form = document.getElementById("formContact");
const msg = document.getElementById("msg");

btnTheme.onclick = function () {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    btnTheme.textContent = "Mode clair";
  } else {
    btnTheme.textContent = "Mode sombre";
  }
};

btnTop.onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

form.onsubmit = function (event) {
  event.preventDefault();

  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const tel = document.getElementById("tel").value.trim();
  const message = document.getElementById("message").value.trim();

  if (nom === "" || email === "" || tel === "" || message === "") {
    msg.textContent = "Veuillez remplir tous les champs.";
    return;
  }

  if (!alphaNum(nom)) {
    msg.textContent = "Le nom doit contenir uniquement des lettres et des chiffres.";
    return;
  }

  if (!estTelValide(tel)) {
    msg.textContent = "Le téléphone doit contenir exactement 8 chiffres.";
    return;
  }

  msg.textContent = "Message envoyé !";
  form.reset();
};