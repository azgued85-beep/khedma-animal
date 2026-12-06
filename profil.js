var parametres = new URLSearchParams(window.location.search);
var id = Number(parametres.get("id"));
var animal = trouverAnimal(id);
var contenu = document.getElementById("contenu-profil");

function jauge(titre, valeur) {
  return '<div class="jauge-texte"><span>' + titre + "</span><strong>" + valeur + " %</strong></div>" +
         '<div class="jauge"><div style="width:' + valeur + '%"></div></div>';
}

if (animal === null) {
  contenu.innerHTML = '<div class="vide"><div class="grand-emoji">🔍</div><h2>Animal introuvable</h2>' +
    '<p>Cet animal n\'existe pas ou n\'est plus disponible.</p><a class="bouton" href="animaux.html">Retour aux animaux</a></div>';
} else {
  document.title = animal.nom + " – PetConnect";
  document.getElementById("nom-fil").textContent = "Profil de " + animal.nom;

  var etiquettes = "";
  for (var i = 0; i < animal.traits.length; i++) {
    etiquettes += '<span class="etiquette">' + animal.traits[i] + "</span>";
  }

  // Animaux similaires : même espèce, autre animal, maximum 3
  var similaires = "";
  var nb = 0;
  for (var j = 0; j < animaux.length; j++) {
    var s = animaux[j];
    if (s.espece === animal.espece && s.id !== animal.id && nb < 3) {
      similaires += '<div class="mini-carte"><div class="image-box">' + imageHtml(s.photo, s.emoji, s.nom) + "</div>" +
        "<strong>" + s.nom + "</strong><br>" + ageEnTexte(s.ageMois) + " – " + s.taille + "<br>" +
        '<a href="profil.html?id=' + s.id + '">Voir le profil</a></div>';
      nb++;
    }
  }
  if (nb === 0) { similaires = "<p>Aucun animal similaire pour le moment.</p>"; }

  var html = '<div class="profil-grille">';

  // Colonne 1 : photos
  html += "<div>";
  html += '<div class="photo-principale" id="photo-principale">' + imageHtml(animal.photo, animal.emoji, animal.nom) + "</div>";
  html += '<div class="miniatures">';
  for (var k = 0; k < 3; k++) {
    html += '<div class="miniature' + (k === 0 ? " actif" : "") + '" data-photo="' + animal.photo + '">' + imageHtml(animal.photo, animal.emoji, animal.nom) + "</div>";
  }
  html += "</div></div>";

  // Colonne 2 : infos + à propos
  html += "<div>";
  html += '<div class="boite"><div class="profil-titre"><h1>' + animal.nom + '</h1><span class="badge' + (animal.statut === "Adopté" ? " badge-adopte" : "") + '">' +
          (animal.statut === "Disponible" ? "Disponible pour l'adoption" : "Adopté") + "</span></div>";
  html += '<div class="infos-grille"><span><strong>Espèce :</strong> ' + animal.espece + "</span><span><strong>Sexe :</strong> " + animal.sexe + "</span>" +
          "<span><strong>Race :</strong> " + animal.race + "</span><span><strong>Taille :</strong> " + animal.taille + "</span>" +
          "<span><strong>Âge :</strong> " + ageEnTexte(animal.ageMois) + "</span><span><strong>Lieu :</strong> " + animal.ville + ", Tunisie</span></div>";
  html += '<div class="etiquettes">' + etiquettes + "</div>";
  html += '<div class="boutons-ligne">';
  if (animal.statut === "Disponible") {
    html += '<a class="bouton" href="adoption.html?id=' + animal.id + '">Demander l\'adoption</a>';
  } else {
    html += '<button class="bouton" disabled>Déjà adopté</button>';
  }
  html += '<button class="bouton bouton-clair" id="bouton-favori"></button></div></div>';
  html += '<div class="boite"><h2>À propos de ' + animal.nom + "</h2><p>" + animal.description + "</p></div>";
  html += "</div>";

  // Colonne 3 : personnalité, besoins, processus, similaires
  html += "<div>";
  html += '<div class="boite"><h2>Personnalité</h2>' + jauge("Sociabilité", animal.amitie) + jauge("Énergie", animal.energie) + jauge("Éducation", animal.education) + "</div>";
  html += '<div class="boite"><h2>✅ Besoins particuliers</h2><p>' + animal.besoins + "</p></div>";
  html += '<div class="boite"><h2>Processus d\'adoption</h2><div class="processus">' +
          '<div><div class="icone">📋</div>Déposer une demande</div>' +
          '<div><div class="icone">📹</div>Rencontre virtuelle</div>' +
          '<div><div class="icone">🏠</div>Finaliser l\'adoption</div></div></div>';
  html += "<h2>Animaux similaires</h2><div class=\"similaires\">" + similaires + "</div>";
  html += "</div></div>";

  contenu.innerHTML = html;

  // Bouton favori
  var boutonFavori = document.getElementById("bouton-favori");
  function majBoutonFavori() {
    if (estFavori(animal.id)) {
      boutonFavori.textContent = "♥ Retirer des favoris";
    } else {
      boutonFavori.textContent = "♡ Ajouter aux favoris";
    }
  }
  boutonFavori.addEventListener("click", function () {
    basculerFavori(animal.id);
    majBoutonFavori();
  });
  majBoutonFavori();

  // Miniatures : changer la photo principale
  var miniatures = document.querySelectorAll(".miniature");
  for (var m = 0; m < miniatures.length; m++) {
    miniatures[m].addEventListener("click", function () {
      for (var n = 0; n < miniatures.length; n++) { miniatures[n].classList.remove("actif"); }
      this.classList.add("actif");
    });
  }
}