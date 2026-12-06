var zoneFavoris = document.getElementById("liste-favoris");
var zoneVide = document.getElementById("favoris-vide");

function afficherFavoris() {
  var ids = getFavoris();
  var html = "";
  for (var i = 0; i < ids.length; i++) {
    var a = trouverAnimal(ids[i]);
    if (a !== null) {
      html += creerCarte(a);
    }
  }
  zoneFavoris.innerHTML = html;
  if (html === "") {
    zoneVide.style.display = "block";
  } else {
    zoneVide.style.display = "none";
  }
}

activerCoeurs(zoneFavoris, afficherFavoris);
afficherFavoris();