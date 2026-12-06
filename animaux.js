var ANIMAUX_PAR_PAGE = 6;
var pageCourante = 1;

var liste = document.getElementById("liste-animaux");
var compteurTexte = document.getElementById("compteur");
var zonePagination = document.getElementById("pagination");
var champRecherche = document.getElementById("recherche");
var filtreEspece = document.getElementById("filtre-espece");
var filtreAge = document.getElementById("filtre-age");
var filtreTaille = document.getElementById("filtre-taille");
var filtreStatut = document.getElementById("filtre-statut");
var tri = document.getElementById("tri");

function afficher() {
  // 1. Filtrer
  var resultats = [];
  var recherche = champRecherche.value.toLowerCase();
  for (var i = 0; i < animaux.length; i++) {
    var a = animaux[i];
    var ok = true;
    if (recherche !== "" && a.nom.toLowerCase().indexOf(recherche) === -1) { ok = false; }
    if (filtreEspece.value !== "Tous" && a.espece !== filtreEspece.value) { ok = false; }
    if (filtreAge.value !== "Tous" && categorieAge(a.ageMois) !== filtreAge.value) { ok = false; }
    if (filtreTaille.value !== "Tous" && a.taille !== filtreTaille.value) { ok = false; }
    if (filtreStatut.value !== "Tous" && a.statut !== filtreStatut.value) { ok = false; }
    if (ok) { resultats.push(a); }
  }

  // 2. Trier
  if (tri.value === "jeune") {
    resultats.sort(function (x, y) { return x.ageMois - y.ageMois; });
  } else if (tri.value === "age") {
    resultats.sort(function (x, y) { return y.ageMois - x.ageMois; });
  } else {
    resultats.sort(function (x, y) { return x.nom.localeCompare(y.nom); });
  }

  // 3. Pagination
  var totalPages = Math.ceil(resultats.length / ANIMAUX_PAR_PAGE);
  if (pageCourante > totalPages) { pageCourante = 1; }
  var debut = (pageCourante - 1) * ANIMAUX_PAR_PAGE;
  var pageResultats = resultats.slice(debut, debut + ANIMAUX_PAR_PAGE);

  // 4. Affichage
  compteurTexte.textContent = "Affichage de " + pageResultats.length + " animaux sur " + resultats.length + " (total : " + animaux.length + ")";
  if (resultats.length === 0) {
    liste.innerHTML = '<p class="aucun-resultat">Aucun animal ne correspond à votre recherche. Essayez de modifier les filtres.</p>';
  } else {
    var html = "";
    for (var j = 0; j < pageResultats.length; j++) {
      html += creerCarte(pageResultats[j]);
    }
    liste.innerHTML = html;
  }
  afficherPagination(totalPages);
}

function afficherPagination(totalPages) {
  var html = "";
  if (totalPages > 1) {
    html += '<button data-page="' + (pageCourante - 1) + '"' + (pageCourante === 1 ? " disabled" : "") + ">Précédent</button>";
    for (var p = 1; p <= totalPages; p++) {
      html += '<button data-page="' + p + '"' + (p === pageCourante ? ' class="actif"' : "") + ">" + p + "</button>";
    }
    html += '<button data-page="' + (pageCourante + 1) + '"' + (pageCourante === totalPages ? " disabled" : "") + ">Suivant</button>";
  }
  zonePagination.innerHTML = html;
}

zonePagination.addEventListener("click", function (evenement) {
  var bouton = evenement.target.closest("button");
  if (bouton === null || bouton.disabled) { return; }
  pageCourante = Number(bouton.getAttribute("data-page"));
  afficher();
});

// Quand un filtre change, on revient à la page 1
function filtreChange() {
  pageCourante = 1;
  afficher();
}
champRecherche.addEventListener("input", filtreChange);
filtreEspece.addEventListener("change", filtreChange);
filtreAge.addEventListener("change", filtreChange);
filtreTaille.addEventListener("change", filtreChange);
filtreStatut.addEventListener("change", filtreChange);
tri.addEventListener("change", filtreChange);

document.getElementById("effacer").addEventListener("click", function () {
  champRecherche.value = "";
  filtreEspece.value = "Tous";
  filtreAge.value = "Tous";
  filtreTaille.value = "Tous";
  filtreStatut.value = "Disponible";
  tri.value = "jeune";
  filtreChange();
});

activerCoeurs(liste, afficher);
afficher();