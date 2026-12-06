var formulaire = document.getElementById("formulaire-adoption");
var zoneRecap = document.getElementById("zone-recap");
var zoneSucces = document.getElementById("zone-succes");
var choixAnimal = document.getElementById("animal");
var carteAnimal = document.getElementById("carte-animal");
var etapes = document.querySelectorAll(".etape");

// --- Remplir la liste des animaux disponibles ---
var texteOptions = '<option value="">Choisir un animal</option>';
for (var i = 0; i < animaux.length; i++) {
  if (animaux[i].statut === "Disponible") {
    texteOptions += '<option value="' + animaux[i].id + '">' + animaux[i].nom + " (" + animaux[i].race + ")</option>";
  }
}
choixAnimal.innerHTML = texteOptions;

var idUrl = new URLSearchParams(window.location.search).get("id");
if (idUrl !== null) {
  choixAnimal.value = idUrl;
}

function afficherCarteAnimal() {
  var a = trouverAnimal(Number(choixAnimal.value));
  if (a === null) {
    carteAnimal.innerHTML = "<p>Choisissez un animal pour voir sa fiche.</p>";
  } else {
    carteAnimal.innerHTML = '<div class="carte-image">' + imageHtml(a.photo, a.emoji, a.nom) + "</div>" +
      "<h3>" + a.nom + "</h3><p><strong>Race :</strong> " + a.race + "</p><p><strong>Âge :</strong> " + ageEnTexte(a.ageMois) +
      '</p><span class="badge">' + a.statut + "</span>";
  }
}
choixAnimal.addEventListener("change", afficherCarteAnimal);
afficherCarteAnimal();

// --- Barre d'étapes ---
function afficherEtape(numero) {
  for (var k = 0; k < etapes.length; k++) {
    etapes[k].classList.remove("fait");
    etapes[k].classList.remove("courante");
    if (k < numero - 1) {
      etapes[k].classList.add("fait");
      etapes[k].querySelector(".rond").textContent = "✓";
    } else {
      etapes[k].querySelector(".rond").textContent = k + 1;
    }
    if (k === numero - 1) {
      etapes[k].classList.add("courante");
    }
  }
}
afficherEtape(1);

// --- Lire la valeur d'un groupe de boutons radio ---
function valeurRadio(nom) {
  var radios = document.getElementsByName(nom);
  for (var r = 0; r < radios.length; r++) {
    if (radios[r].checked) { return radios[r].value; }
  }
  return "";
}

// --- Validation de tout le formulaire ---
function validerFormulaire() {
  var valide = true;
  var nom = document.getElementById("nom").value.trim();
  var email = document.getElementById("email").value.trim();
  var tel = document.getElementById("tel").value.trim();

  if (!afficherErreur("animal", choixAnimal.value === "" ? "Veuillez choisir un animal." : "")) { valide = false; }
  if (!afficherErreur("nom", nom.length < 3 ? "Veuillez saisir votre nom et prénom." : "")) { valide = false; }
  if (!afficherErreur("email", emailValide(email) ? "" : "Veuillez saisir une adresse e-mail valide.")) { valide = false; }
  if (!afficherErreur("tel", telephoneValide(tel) ? "" : "Veuillez saisir un numéro d'au moins 8 chiffres.")) { valide = false; }
  if (!afficherErreur("logement", document.getElementById("logement").value === "" ? "Veuillez choisir un type de logement." : "")) { valide = false; }
  if (!afficherErreur("foyer", document.getElementById("foyer").value.trim() === "" ? "Veuillez indiquer les membres du foyer." : "")) { valide = false; }
  if (!afficherErreur("motivation", document.getElementById("motivation").value.trim().length < 20 ? "Expliquez votre motivation en 20 caractères minimum." : "")) { valide = false; }
  if (!afficherErreur("engagement", document.getElementById("engagement").checked ? "" : "Vous devez accepter les engagements d'adoption.")) { valide = false; }
  return valide;
}

// --- Bouton "Réviser ma demande" ---
formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault();
  if (!validerFormulaire()) {
    zoneSucces.innerHTML = '<div class="message-echec">Le formulaire contient des erreurs. Corrigez les champs en rouge.</div>';
    return;
  }
  zoneSucces.innerHTML = "";
  var a = trouverAnimal(Number(choixAnimal.value));
  zoneRecap.innerHTML = '<h2>Vérifiez votre demande</h2><dl class="recapitulatif">' +
    "<dt>Animal</dt><dd>" + a.nom + " (" + a.race + ")</dd>" +
    "<dt>Nom complet</dt><dd>" + document.getElementById("nom").value + "</dd>" +
    "<dt>E-mail</dt><dd>" + document.getElementById("email").value + "</dd>" +
    "<dt>Téléphone</dt><dd>" + document.getElementById("tel").value + "</dd>" +
    "<dt>Logement</dt><dd>" + document.getElementById("logement").value + " – Jardin : " + valeurRadio("jardin") + "</dd>" +
    "<dt>Membres du foyer</dt><dd>" + document.getElementById("foyer").value + "</dd>" +
    "<dt>Animal déjà possédé</dt><dd>" + valeurRadio("deja") + "</dd>" +
    "<dt>Animal préféré</dt><dd>" + document.getElementById("prefere").value + "</dd>" +
    "<dt>Motivation</dt><dd>" + document.getElementById("motivation").value + "</dd></dl>" +
    '<div class="boutons-ligne"><button class="bouton bouton-contour" id="modifier" type="button">Modifier</button>' +
    '<button class="bouton" id="envoyer" type="button">Envoyer la demande</button></div>';
  formulaire.style.display = "none";
  zoneRecap.style.display = "block";
  afficherEtape(4);

  document.getElementById("modifier").addEventListener("click", function () {
    zoneRecap.style.display = "none";
    formulaire.style.display = "grid";
    afficherEtape(1);
  });

  document.getElementById("envoyer").addEventListener("click", function () {
    var demandes = lireStockage("demandes");
    demandes.push({
      animalId: a.id,
      animalNom: a.nom,
      nom: document.getElementById("nom").value,
      email: document.getElementById("email").value,
      tel: document.getElementById("tel").value,
      logement: document.getElementById("logement").value,
      jardin: valeurRadio("jardin"),
      foyer: document.getElementById("foyer").value,
      dejaAnimal: valeurRadio("deja"),
      experience: document.getElementById("experience").value,
      prefere: document.getElementById("prefere").value,
      motivation: document.getElementById("motivation").value,
      date: new Date().toLocaleDateString("fr-FR")
    });
    ecrireStockage("demandes", demandes);
    zoneRecap.style.display = "none";
    zoneSucces.innerHTML = '<div class="message-succes"><strong>Merci ! Votre demande a bien été enregistrée.</strong><br>' +
      "Notre équipe vous contactera très bientôt au sujet de " + a.nom + ".</div>" +
      '<p><a class="bouton" href="animaux.html">Voir d\'autres animaux</a></p>';
    afficherEtape(5);
  });
});

// Bouton "Retour"
document.getElementById("retour").addEventListener("click", function () {
  if (idUrl !== null) {
    window.location.href = "profil.html?id=" + idUrl;
  } else {
    window.location.href = "animaux.html";
  }
});