export type FormationCategorie = 'france' | 'digital' | 'entrepreneuriat' | 'esthetique' | 'insertion';
export type Filtre = FormationCategorie | 'tous';

export type Formation = {
  id: string;
  categorie: FormationCategorie;
  title: string;
  text: string;
  tags: string[];
  duree: string;
  prix: string;
  image: string; // texte provisoire en attendant les vraies images
  featured?: boolean; // true = affichée sur la page d'accueil
};

export const FILTRES: { id: Filtre; label: string }[] = [
  { id: 'tous', label: 'Toutes' },
  { id: 'france', label: 'Études en France' },
  { id: 'digital', label: 'Digital & communication' },
  { id: 'entrepreneuriat', label: 'Entrepreneuriat' },
  { id: 'esthetique', label: 'Esthétique' },
  { id: 'insertion', label: 'Insertion professionnelle' },
];

// Nom lisible de chaque catégorie (pour l'étiquette sur la carte)
export const NOM_CATEGORIE: Record<FormationCategorie, string> = {
  france: 'Études en France',
  digital: 'Digital & communication',
  entrepreneuriat: 'Entrepreneuriat',
  esthetique: 'Esthétique',
  insertion: 'Insertion professionnelle',
};

export const FORMATIONS: Formation[] = [
  {
    id: 'projet-etudes',
    categorie: 'france',
    title: "Projet d'études & professionnel",
    text: 'Préparez un dossier Campus France solide, cohérent et stratégique.',
    tags: ['Choix de formation', 'Argumentaire', 'Entretien'],
    duree: '[À COMPLÉTER]',
    prix: '[À COMPLÉTER]',
    image: "[Visuel projet d'études]",
    featured: true,
  },
  {
    id: 'communication-digitale',
    categorie: 'digital',
    title: 'Communication digitale & Réseau',
    text: 'Apprenez à gérer du contenu et à animer une communauté rentable.',
    tags: ['Instagram / Facebook pro', 'Communauté', 'Performances'],
    duree: '[À COMPLÉTER]',
    prix: '[À COMPLÉTER]',
    image: '[Visuel réseaux sociaux]',
    featured: true,
  },
  {
    id: 'entrepreneuriat',
    categorie: 'entrepreneuriat',
    title: 'Entrepreneuriat',
    text: '[À COMPLÉTER : description et programme de la formation]',
    tags: ['À votre rythme', 'Certificat'],
    duree: '[À COMPLÉTER]',
    prix: '[À COMPLÉTER]',
    image: '[Visuel entrepreneuriat]',
    featured: true,
  },
  {
    id: 'esthetique',
    categorie: 'esthetique',
    title: 'Esthétique',
    text: '[À COMPLÉTER : description et programme de la formation]',
    tags: ['Certificat'],
    duree: '[À COMPLÉTER]',
    prix: '[À COMPLÉTER]',
    image: '[Visuel esthétique]',
  },
  {
    id: 'insertion-pro',
    categorie: 'insertion',
    title: 'Insertion professionnelle',
    text: '[À COMPLÉTER : description et programme de la formation]',
    tags: ['Certificat'],
    duree: '[À COMPLÉTER]',
    prix: '[À COMPLÉTER]',
    image: '[Visuel insertion professionnelle]',
  },
];