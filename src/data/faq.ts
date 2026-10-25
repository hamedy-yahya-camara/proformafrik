export type FaqCategorie = 'formations' | 'france' | 'paiement' | 'contact';

export type FaqItem = {
  categorie: FaqCategorie;
  question: string;
  reponse: string;
};

export const CATEGORIES: { id: FaqCategorie; label: string }[] = [
  { id: 'formations', label: 'Formations' },
  { id: 'france', label: 'Études en France' },
  { id: 'paiement', label: 'Paiement' },
  { id: 'contact', label: 'Contact' },
];

export const FAQ: FaqItem[] = [
  // ----- Formations -----
  {
    categorie: 'formations',
    question: 'Comment suivre les formations ?',
    reponse:
      "Nos cours sont 100 % en ligne, accessibles depuis l'Afrique et la diaspora. Vous avancez à votre rythme.",
  },
  {
    categorie: 'formations',
    question: 'Recevrai-je un certificat ?',
    reponse: 'Oui, chaque formation validée donne droit à un certificat ProformAfrik reconnu.',
  },
  {
    categorie: 'formations',
    question: 'Combien de temps dure une formation ?',
    reponse: '[À COMPLÉTER : durée moyenne d’une formation, nombre d’heures par semaine]',
  },
  {
    categorie: 'formations',
    question: 'Faut-il un niveau ou un diplôme particulier ?',
    reponse: '[À COMPLÉTER : prérequis éventuels selon les formations]',
  },
  {
    categorie: 'formations',
    question: 'De quel matériel ai-je besoin ?',
    reponse:
      'Un smartphone ou un ordinateur avec une connexion internet. [À CONFIRMER par ProformAfrik]',
  },

  // ----- Études en France -----
  {
    categorie: 'france',
    question: "En quoi consiste l'accompagnement études en France ?",
    reponse:
      "Orientation et choix de formation, dossier Campus France structuré et cohérent, préparation à l'entretien, projet professionnel aligné et suivi jusqu'à votre installation en France.",
  },
  {
    categorie: 'france',
    question: 'Proposez-vous un accompagnement personnalisé ?',
    reponse: 'Oui, avec Diaspora Impact et nos coachings dédiés.',
  },
  {
    categorie: 'france',
    question: 'Quand faut-il commencer les démarches Campus France ?',
    reponse: '[À COMPLÉTER : période idéale pour démarrer l’accompagnement]',
  },
  {
    categorie: 'france',
    question: "M'aidez-vous pour le visa et le logement ?",
    reponse:
      "Nous vous accompagnons dans la préparation du visa et jusqu'à votre installation. [À COMPLÉTER : détail de l'aide au logement]",
  },

  // ----- Paiement -----
  {
    categorie: 'paiement',
    question: 'Quels moyens de paiement acceptez-vous ?',
    reponse: 'Mobile Money, cartes bancaires locales et internationales.',
  },
  {
    categorie: 'paiement',
    question: 'Combien coûtent les formations et l’accompagnement ?',
    reponse: '[À COMPLÉTER : tarifs ou fourchette de prix]',
  },
  {
    categorie: 'paiement',
    question: 'Puis-je payer en plusieurs fois ?',
    reponse: '[À COMPLÉTER : paiement échelonné possible ou non]',
  },

  // ----- Contact -----
  {
    categorie: 'contact',
    question: 'Comment vous contacter ?',
    reponse:
      'Par WhatsApp au +33 6 78 32 47 18 ou par email à contact@proformafrik.com. Support du lundi au vendredi, de 10h à 19h (heure de Paris). Réponse sous 48 heures.',
  },
  {
    categorie: 'contact',
    question: 'Depuis quels pays peut-on vous rejoindre ?',
    reponse:
      'ProformAfrik est basée en France et présente en Afrique, en Europe et au Canada. Nos formations sont accessibles partout grâce au 100 % en ligne.',
  },
];