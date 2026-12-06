// ===== Données des animaux (tableau d'objets) =====
// Les photos sont dans le dossier "images/". Le champ "photo" donne le fichier.
// Si un fichier est absent, un emoji s'affiche à la place.

var animaux = [
  {
    id: 1, nom: "Max", espece: "Chien", race: "Golden Retriever", sexe: "Mâle",
    ageMois: 24, taille: "Moyenne", ville: "Sousse", statut: "Disponible",
    emoji: "🐶", photo: "images/max.jpg",
    traits: ["Amical", "Joueur", "Loyal", "Doux"],
    description: "Max est un rayon de soleil à la recherche de sa famille pour la vie. Ce jeune Golden Retriever a été secouru d'une situation difficile et il est devenu un chien heureux et affectueux. Il adore jouer à la balle, faire de longues promenades et se blottir sur le canapé. Il est propre, connaît les ordres de base et a très envie d'apprendre.",
    besoins: "Max n'a aucun besoin médical ou comportemental particulier. Il est à jour de ses vaccins et il est stérilisé.",
    amitie: 95, energie: 80, education: 90
  },
  {
    id: 2, nom: "Luna", espece: "Chat", race: "Persan", sexe: "Femelle",
    ageMois: 48, taille: "Moyenne", ville: "Tunis", statut: "Disponible",
    emoji: "🐱", photo: "images/luna.jpg",
    traits: ["Calme", "Câline", "Élégante"],
    description: "Luna est une chatte persane au pelage crème et blanc, long et soyeux. Elle aime les journées tranquilles, les câlins sur les genoux et les rayons de soleil près de la fenêtre. Elle a besoin d'un brossage régulier.",
    besoins: "Luna doit être brossée tous les jours. Elle est vaccinée et stérilisée.",
    amitie: 85, energie: 35, education: 70
  },
  {
    id: 3, nom: "Buddy", espece: "Chien", race: "Dobermann", sexe: "Mâle",
    ageMois: 36, taille: "Grande", ville: "Sfax", statut: "Disponible",
    emoji: "🐕‍🦺", photo: "images/buddy.jpg",
    traits: ["Élégant", "Loyal", "Protecteur"],
    description: "Buddy est un dobermann élégant et très attaché à sa famille. Calme à la maison, il est sportif dehors et adore apprendre de nouveaux ordres. Il a besoin d'un maître calme et cohérent.",
    besoins: "Buddy est vacciné et identifié par puce électronique. Il a besoin d'exercice tous les jours.",
    amitie: 80, energie: 85, education: 95
  },
  {
    id: 4, nom: "Charlie", espece: "Chien", race: "American Bully", sexe: "Mâle",
    ageMois: 30, taille: "Moyenne", ville: "Nabeul", statut: "Disponible",
    emoji: "🐕", photo: "images/charlie.jpg",
    traits: ["Affectueux", "Costaud", "Joueur"],
    description: "Charlie est un American Bully à la carrure impressionnante mais au cœur tendre. Il adore les câlins et les jeux. Il s'entend très bien avec les enfants et cherche une famille patiente.",
    besoins: "Charlie est vacciné et stérilisé. Une éducation positive est recommandée.",
    amitie: 92, energie: 70, education: 65
  },
  {
    id: 5, nom: "Oliver", espece: "Chat", race: "British Shorthair", sexe: "Mâle",
    ageMois: 96, taille: "Moyenne", ville: "Bizerte", statut: "Disponible",
    emoji: "🐱", photo: "images/oliver.jpg",
    traits: ["Tranquille", "Fidèle", "Observateur"],
    description: "Oliver est un chat gris aux grands yeux orange. Discret et affectueux, il aime observer ce qui se passe autour de lui. Il est parfait pour un appartement et pour profiter de journées paisibles.",
    besoins: "Oliver est senior : un suivi vétérinaire annuel est conseillé. Il est vacciné et stérilisé.",
    amitie: 80, energie: 40, education: 75
  },
  {
    id: 6, nom: "Rocky", espece: "Chien", race: "Berger allemand", sexe: "Mâle",
    ageMois: 18, taille: "Grande", ville: "Monastir", statut: "Disponible",
    emoji: "🐕‍🦺", photo: "images/rocky.jpg",
    traits: ["Intelligent", "Protecteur", "Actif"],
    description: "Rocky est un jeune berger allemand intelligent et vif. Il a besoin d'espace, d'activités et d'une famille qui sait lui donner des repères clairs.",
    besoins: "Rocky a besoin d'un jardin clôturé et de beaucoup d'exercice. Il est vacciné.",
    amitie: 75, energie: 90, education: 85
  },
  {
    id: 7, nom: "Bella", espece: "Chien", race: "Dogue allemand arlequin", sexe: "Femelle",
    ageMois: 20, taille: "Grande", ville: "Hammamet", statut: "Disponible",
    emoji: "🐕", photo: "images/bella.jpg",
    traits: ["Douce", "Gentille", "Géante"],
    description: "Bella est une jeune dogue allemande arlequin au pelage tacheté. Malgré sa taille, c'est un vrai toutou calme et doux. Elle a besoin d'espace et d'une famille qui n'a pas peur des grands chiens.",
    besoins: "Bella est vaccinée et stérilisée. Elle a besoin d'un grand espace pour se reposer.",
    amitie: 90, energie: 55, education: 72
  },
  {
    id: 8, nom: "Mia", espece: "Chat", race: "Siamois", sexe: "Femelle",
    ageMois: 4, taille: "Petite", ville: "Ariana", statut: "Adopté",
    emoji: "🐈", photo: "images/mia.jpg",
    traits: ["Espiègle", "Curieuse"],
    description: "Mia est une chatonne siamoise de quatre mois aux yeux bleus, pleine d'énergie. Elle a déjà trouvé sa famille !",
    besoins: "Mia a été adoptée. Elle était en cours de vaccination.",
    amitie: 90, energie: 95, education: 40
  },
  {
    id: 9, nom: "Rio", espece: "Autre", race: "Ara bleu et jaune", sexe: "Mâle",
    ageMois: 60, taille: "Petite", ville: "Tunis", statut: "Disponible",
    emoji: "🦜", photo: "images/rio.jpg",
    traits: ["Bavard", "Coloré", "Intelligent"],
    description: "Rio est un magnifique ara bleu et jaune, habitué à se percher sur le bras de son maître. Il aime imiter les sons et les mots. Il a besoin de compagnie et de stimulation tous les jours.",
    besoins: "Rio a besoin d'une grande volière et de beaucoup d'attention.",
    amitie: 70, energie: 75, education: 80
  },
  {
    id: 10, nom: "Neige", espece: "Autre", race: "Lapin nain blanc", sexe: "Femelle",
    ageMois: 12, taille: "Petite", ville: "Sousse", statut: "Disponible",
    emoji: "🐰", photo: "images/neige.jpg",
    traits: ["Douce", "Timide", "Gourmande"],
    description: "Neige est une petite lapine blanche aux grands yeux noirs. Un peu timide au début, elle devient très affectueuse avec un peu de patience.",
    besoins: "Neige a besoin d'un enclos spacieux et de foin frais chaque jour.",
    amitie: 70, energie: 60, education: 50
  },
  {
    id: 11, nom: "Simba", espece: "Chat", race: "Bengal", sexe: "Mâle",
    ageMois: 36, taille: "Moyenne", ville: "Sfax", statut: "Disponible",
    emoji: "🐈", photo: "images/simba.jpg",
    traits: ["Aventurier", "Curieux", "Athlétique"],
    description: "Simba est un chat bengal au pelage léopard. Très curieux et agile, il adore grimper et explorer. Il cherche une famille qui lui offrira des jeux et de l'espace.",
    besoins: "Simba a besoin de jeux et d'un arbre à chat. Il est vacciné et stérilisé.",
    amitie: 78, energie: 92, education: 70
  },
  {
    id: 12, nom: "Olgua", espece: "Chien", race: "Berger allemand", sexe: "Femelle",
    ageMois: 96, taille: "Grande", ville: "Akouda, Sousse", statut: "Disponible",
    emoji: "🐕‍🦺", photo: "images/olgua.jpg",
    traits: ["Loyale", "Calme", "Sage", "Affectueuse"],
    description: "Olgua est une chienne berger allemand de 8 ans, calme et très attachée aux humains. Elle adore se détendre dans l'herbe, se promener sous les oliviers et rester près de sa famille. Sa sagesse et sa douceur en font une compagne idéale pour un foyer tranquille.",
    besoins: "Olgua est senior : un suivi vétérinaire régulier est conseillé. Elle a besoin de promenades calmes et d'un endroit confortable pour se reposer.",
    amitie: 88, energie: 45, education: 90
  }
];