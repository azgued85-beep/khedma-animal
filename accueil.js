// Animaux à la une : les 3 premiers animaux disponibles
var zone = document.getElementById("animaux-une");

function afficherUne() {
  var html = "";
  var compteur = 0;
  for (var i = 0; i < animaux.length; i++) {
    if (animaux[i].statut === "Disponible" && compteur < 3) {
      html += creerCarte(animaux[i]);
      compteur++;
    }
  }
  zone.innerHTML = html;
}

activerCoeurs(zone, afficherUne);
afficherUne();