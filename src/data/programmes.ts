// Programme détaillé de chaque formation (proposition à valider par ProformAfrik).
// La clé est l'id de la formation dans formations.ts.

export type Module = { titre: string; contenu: string };

export type Programme = {
  objectif: string;
  dureeIndicative: string; // rythme proposé, affiché à titre indicatif
  public: string;
  prerequis: string;
  modules: Module[];
  coaching: string;
  projetFinal: string;
  pratique?: string;
  avertissement?: string;
};

export const PROGRAMMES: Record<string, Programme> = {
  'projet-etudes': {
    objectif:
      "Repartir avec un dossier Études en France complet et un entretien Campus France préparé.",
    dureeIndicative: '6 semaines · environ 4 h par semaine',
    public: 'Étudiants et bacheliers qui veulent poursuivre leurs études en France.',
    prerequis: 'Aucun.',
    modules: [
      { titre: 'Définir son projet', contenu: "Bilan du parcours, motivations, choix du domaine et du niveau d'études visé." },
      { titre: 'Choisir ses formations en France', contenu: 'Système LMD, universités et écoles, critères de choix, calendrier de la procédure Études en France.' },
      { titre: 'Construire son dossier', contenu: 'Pièces à fournir, CV, relevés de notes, lettres de motivation adaptées à chaque formation.' },
      { titre: 'Argumentaire et projet professionnel', contenu: 'Cohérence entre parcours, formation choisie et métier visé ; savoir le présenter clairement.' },
      { titre: "Réussir l'entretien Campus France", contenu: 'Questions fréquentes, posture, réponses types, simulation filmée.' },
      { titre: "Après l'acceptation", contenu: "Visa étudiant, justificatifs de ressources, logement, budget, premières démarches à l'arrivée." },
    ],
    coaching: "3 séances individuelles : diagnostic du projet, relecture complète du dossier, simulation d'entretien.",
    projetFinal: "Dossier Études en France complet et relu, plus une simulation d'entretien validée par le formateur.",
  },
  'communication-digitale': {
    objectif: "Savoir gérer les réseaux sociaux d'une activité et en mesurer les résultats.",
    dureeIndicative: '6 semaines · environ 4 h par semaine',
    public: 'Entrepreneurs, commerçants, futurs community managers.',
    prerequis: 'Savoir utiliser un smartphone et les réseaux sociaux.',
    modules: [
      { titre: 'Stratégie de communication', contenu: 'Objectifs, cible, positionnement, choix des réseaux adaptés.' },
      { titre: 'Créer ses pages pro', contenu: 'Facebook, Instagram, WhatsApp Business, LinkedIn : création et optimisation.' },
      { titre: 'Créer du contenu', contenu: 'Visuels avec Canva, vidéos courtes (Reels, TikTok), textes qui donnent envie, calendrier éditorial.' },
      { titre: 'Animer une communauté', contenu: 'Engagement, réponses aux messages et commentaires, gestion des avis, fidélisation.' },
      { titre: 'Publicité et croissance', contenu: 'Bases de la publicité Facebook et Instagram : budget, ciblage, suivi.' },
      { titre: 'Mesurer et ajuster', contenu: 'Statistiques des réseaux, indicateurs clés, améliorer ce qui marche.' },
    ],
    coaching: "2 séances individuelles : audit de vos pages, revue du projet final.",
    projetFinal: 'Plan de communication sur un mois pour une marque réelle ou fictive, avec 10 publications créées.',
  },
  entrepreneuriat: {
    objectif: "Passer d'une idée à un projet structuré, prêt à être lancé.",
    dureeIndicative: '8 semaines · environ 4 h par semaine',
    public: "Porteurs de projet en Afrique ou dans la diaspora.",
    prerequis: "Avoir une idée d'activité, même vague.",
    modules: [
      { titre: "De l'idée au projet", contenu: 'Identifier un vrai besoin, observer la concurrence, étude de marché simple sur le terrain.' },
      { titre: 'Modèle économique', contenu: 'Business Model Canvas, offre, clients cibles, fixation des prix.' },
      { titre: 'Finances de base', contenu: 'Coûts, marge, seuil de rentabilité, trésorerie ; financements : épargne, tontine, microcrédit, subventions.' },
      { titre: 'Cadre légal', contenu: "Choisir une forme d'activité et les formalités de base (à adapter selon le pays)." },
      { titre: 'Vendre', contenu: 'Marketing, vente en direct et sur WhatsApp ou les réseaux, fidélisation des clients.' },
      { titre: 'Lancer et piloter', contenu: "Plan d'action sur 90 jours, tableau de bord, indicateurs à suivre." },
    ],
    coaching: "3 séances individuelles : validation de l'idée, revue du modèle économique et des chiffres, préparation du pitch.",
    projetFinal: 'Business plan simplifié (5 à 10 pages) et pitch de 3 minutes présenté en visio.',
  },
  esthetique: {
    objectif: 'Maîtriser les soins de base et savoir lancer son activité beauté.',
    dureeIndicative: '8 semaines · environ 4 h par semaine',
    public: 'Personnes qui veulent se lancer ou se perfectionner dans la beauté.',
    prerequis: "Un kit de matériel de base (liste fournie à l'inscription).",
    modules: [
      { titre: 'Hygiène, sécurité et accueil', contenu: "Règles d'hygiène, désinfection du matériel, accueil et conseil du client." },
      { titre: 'Connaître la peau', contenu: 'Types de peau, peaux noires et métissées, choix des produits.' },
      { titre: 'Soins du visage', contenu: 'Protocole complet : démaquillage, gommage, masque, modelage.' },
      { titre: 'Beauté des mains et des pieds', contenu: 'Manucure, pédicure, pose de vernis et de semi-permanent.' },
      { titre: 'Maquillage', contenu: 'Maquillage jour et soirée, adapté à chaque carnation.' },
      { titre: 'Lancer son activité beauté', contenu: 'Fixer ses tarifs, travailler à domicile ou en salon, photos avant/après, réseaux sociaux.' },
    ],
    pratique: 'Pour chaque module, vous envoyez une vidéo de votre pratique, corrigée par la formatrice.',
    coaching: '3 séances individuelles : correction de la pratique, conseils personnalisés, préparation du lancement.',
    projetFinal: 'Réalisation complète filmée (soin du visage et maquillage) et grille de tarifs de votre activité.',
    avertissement:
      "Le certificat ProformAfrik ne remplace pas un diplôme d'État lorsque le métier en exige un (en France, le CAP Esthétique pour exercer en institut).",
  },
  'insertion-pro': {
    objectif: 'Avoir un CV, un profil LinkedIn et un entretien prêts pour candidater.',
    dureeIndicative: '4 semaines · environ 4 h par semaine',
    public: 'Jeunes diplômés, personnes en reconversion, nouveaux arrivants en France.',
    prerequis: 'Aucun.',
    modules: [
      { titre: 'Faire le point', contenu: 'Compétences, qualités, valeurs, métiers visés.' },
      { titre: 'CV et lettre de motivation', contenu: 'Normes françaises et internationales, adapter son CV à chaque offre.' },
      { titre: 'LinkedIn et réseau', contenu: 'Profil LinkedIn efficace, contacter des professionnels, développer son réseau.' },
      { titre: 'Chercher un emploi, un stage ou une alternance', contenu: "Sites d'offres, candidatures spontanées, suivi de ses candidatures." },
      { titre: "Réussir l'entretien", contenu: 'Préparation, questions classiques, se présenter en 2 minutes, simulation.' },
      { titre: 'Les codes du monde du travail', contenu: "Culture d'entreprise, communication professionnelle, premières semaines en poste." },
    ],
    coaching: "2 séances individuelles : relecture du CV et du profil LinkedIn, simulation d'entretien.",
    projetFinal: 'CV, lettre de motivation et profil LinkedIn finalisés, plus 5 candidatures envoyées et suivies.',
  },
};

// Ce qui est commun à toutes les formations
export const COMMUN = [
  { icon: 'play-circle-outline', texte: 'Vidéos courtes à suivre à votre rythme, depuis un smartphone ou un ordinateur' },
  { icon: 'document-text-outline', texte: 'Une fiche PDF et un quiz à la fin de chaque module' },
  { icon: 'videocam-outline', texte: 'Séances de coaching individuelles en visio avec un formateur' },
  { icon: 'logo-whatsapp', texte: 'Un groupe WhatsApp pour échanger avec les autres apprenants' },
  { icon: 'ribbon-outline', texte: 'Certificat ProformAfrik une fois les modules, quiz et projet final validés' },
];
