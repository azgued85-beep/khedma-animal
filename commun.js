// ===== Fonctions communes à toutes les pages =====

// --- LocalStorage ---
function lireStockage(cle) {
  var texte = localStorage.getItem(cle);
  if (texte === null) {
    return [];
  }
  return JSON.parse(texte);
}

function ecrireStockage(cle, valeur) {
  localStorage.setItem(cle, JSON.stringify(valeur));
}

// --- Favoris (liste d'identifiants) ---
function getFavoris() {
  return lireStockage("favoris");
}

function estFavori(id) {
  return getFavoris().indexOf(id) !== -1;
}

function basculerFavori(id) {
  var favoris = getFavoris();
  var position = favoris.indexOf(id);
  if (position === -1) {
    favoris.push(id);
  } else {
    favoris.splice(position, 1);
  }
  ecrireStockage("favoris", favoris);
}

// --- Recherche d'un animal par son id ---
function trouverAnimal(id) {
  for (var i = 0; i < animaux.length; i++) {
    if (animaux[i].id === id) {
      return animaux[i];
    }
  }
  return null;
}

// --- Âge ---
function ageEnTexte(mois) {
  if (mois < 12) {
    return mois + " mois";
  }
  var ans = Math.floor(mois / 12);
  var reste = mois % 12;
  var valeur = ans;
  if (reste === 6) {
    valeur = ans + ",5";
  }
  if (mois >= 24) {
    return valeur + " ans";
  }
  return valeur + " an";
}

function categorieAge(mois) {
  if (mois < 24) {
    return "Jeune";
  }
  if (mois < 96) {
    return "Adulte";
  }
  return "Senior";
}

// --- Image avec secours (emoji si la photo n'existe pas) ---
function remplacerImage(img, emoji) {
  img.outerHTML = '<div class="image-secours">' + emoji + "</div>";
}

function imageHtml(chemin, emoji, nom) {
  return '<img src="' + chemin + '" alt="' + nom + '" onerror="remplacerImage(this, \'' + emoji + '\')">';
}

// --- Carte d'un animal (texte HTML) ---
function creerCarte(a) {
  var classeCoeur = "coeur";
  var symbole = "♡";
  if (estFavori(a.id)) {
    classeCoeur = "coeur actif";
    symbole = "♥";
  }
  var classeBadge = "badge";
  if (a.statut === "Adopté") {
    classeBadge = "badge badge-adopte";
  }

  var html = '<article class="carte">';
  html += '<div class="carte-image">' + imageHtml(a.photo, a.emoji, a.nom);
  html += '<button class="' + classeCoeur + '" data-id="' + a.id + '" aria-label="Ajouter ou retirer des favoris">' + symbole + "</button></div>";
  html += '<div class="carte-corps">';
  html += "<h3>" + a.nom + "</h3>";
  html += "<p>" + a.race + " – " + ageEnTexte(a.ageMois) + "</p>";
  html += "<p>" + a.sexe + " – Taille : " + a.taille + "</p>";
  html += "<p>📍 " + a.ville + ", Tunisie</p>";
  html += '<div class="carte-pied"><span class="' + classeBadge + '">' + a.statut + "</span>";
  html += '<a class="bouton bouton-petit" href="profil.html?id=' + a.id + '">Voir le profil</a></div>';
  html += "</div></article>";
  return html;
}

// --- Clic sur les cœurs d'un conteneur ---
function activerCoeurs(conteneur, apres) {
  conteneur.addEventListener("click", function (evenement) {
    var bouton = evenement.target.closest(".coeur");
    if (bouton === null) {
      return;
    }
    var id = Number(bouton.getAttribute("data-id"));
    basculerFavori(id);
    apres();
    // Animation : on retrouve le nouveau cœur (la liste a été réaffichée)
    // et on lui ajoute la classe "pop" qui lance l'animation CSS.
    var nouveauBouton = conteneur.querySelector('.coeur[data-id="' + id + '"]');
    if (nouveauBouton !== null) {
      nouveauBouton.classList.add("pop");
    }
  });
}

// --- Validation simple ---
function emailValide(texte) {
  return texte.indexOf("@") > 0 && texte.lastIndexOf(".") > texte.indexOf("@") + 1 && texte.indexOf(" ") === -1;
}

function telephoneValide(texte) {
  var chiffres = "";
  for (var i = 0; i < texte.length; i++) {
    if (texte[i] >= "0" && texte[i] <= "9") {
      chiffres += texte[i];
    }
  }
  return chiffres.length >= 8;
}

// Affiche (ou efface) une erreur sous un champ
function afficherErreur(idChamp, message) {
  var champ = document.getElementById(idChamp);
  var zone = document.getElementById("erreur-" + idChamp);
  if (zone !== null) {
    zone.textContent = message;
  }
  if (champ !== null) {
    if (message === "") {
      champ.classList.remove("champ-invalide");
    } else {
      champ.classList.add("champ-invalide");
    }
  }
  return message === "";
}

// --- Année dans le pied de page ---
var zoneAnnee = document.getElementById("annee");
if (zoneAnnee !== null) {
  zoneAnnee.textContent = new Date().getFullYear();
}