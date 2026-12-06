// ----- FAQ : ouvrir / fermer les réponses -----
var questions = document.querySelectorAll(".faq-question");
for (var i = 0; i < questions.length; i++) {
  questions[i].addEventListener("click", function () {
    var reponse = this.nextElementSibling;
    reponse.classList.toggle("ouverte");
    if (reponse.classList.contains("ouverte")) {
      this.querySelector("span").textContent = "▲";
    } else {
      this.querySelector("span").textContent = "▼";
    }
  });
}

// ----- Formulaire de contact -----
var formulaire = document.getElementById("formulaire-contact");
var zoneMessage = document.getElementById("message-contact");

formulaire.addEventListener("submit", function (evenement) {
  evenement.preventDefault();
  var valide = true;
  var nom = document.getElementById("nom").value.trim();
  var email = document.getElementById("email").value.trim();
  var sujet = document.getElementById("sujet").value.trim();
  var message = document.getElementById("message").value.trim();

  if (!afficherErreur("nom", nom.length < 3 ? "Veuillez saisir votre nom complet." : "")) { valide = false; }
  if (!afficherErreur("email", emailValide(email) ? "" : "Veuillez saisir une adresse e-mail valide.")) { valide = false; }
  if (!afficherErreur("sujet", sujet === "" ? "Veuillez indiquer un sujet." : "")) { valide = false; }
  if (!afficherErreur("message", message.length < 10 ? "Votre message doit contenir au moins 10 caractères." : "")) { valide = false; }

  if (!valide) {
    zoneMessage.innerHTML = '<div class="message-echec">Veuillez corriger les champs en rouge.</div>';
    return;
  }

  var messages = lireStockage("messages");
  messages.push({ nom: nom, email: email, sujet: sujet, message: message, date: new Date().toLocaleDateString("fr-FR") });
  ecrireStockage("messages", messages);

  formulaire.reset();
  zoneMessage.innerHTML = '<div class="message-succes">Merci ! Votre message a bien été envoyé. Nous vous répondrons dans les plus brefs délais.</div>';
});