export type FormationCategorie = 'france' | 'digital' | 'entrepreneuriat' | 'esthetique' | 'insertion';
export type Filtre = FormationCategorie | 'tous';

export type Formation = {
  id: string;
  categorie: FormationCategorie;
  title: string;
  text: string;
  tags: string[];
  duree?: string; // ex. '6 semaines' – vide = « sur demande »
  prix?: string; // ex. '150 €' – vide = « sur demande »
  // Visuel provisoire (icône) en attendant les vraies photos
  visuel: { icon: string; fond: string; couleur: string };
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
    visuel: { icon: 'school-outline', fond: '#E0F2FE', couleur: '#0369A1' },
    featured: true,
  },
  {
    id: 'communication-digitale',
    categorie: 'digital',
    title: 'Communication digitale & Réseau',
    text: 'Apprenez à gérer du contenu et à animer une communauté rentable.',
    tags: ['Instagram / Facebook pro', 'Communauté', 'Performances'],
    visuel: { icon: 'megaphone-outline', fond: '#EDE9FE', couleur: '#6D28D9' },
    featured: true,
  },
  {
    id: 'entrepreneuriat',
    categorie: 'entrepreneuriat',
    title: 'Entrepreneuriat',
    text: "Structurez votre idée, construisez votre offre et lancez votre activité avec méthode.",
    tags: ['100 % en ligne', 'Certificat'],
    visuel: { icon: 'rocket-outline', fond: '#FEF3C7', couleur: '#B45309' },
    featured: true,
  },
  {
    id: 'esthetique',
    categorie: 'esthetique',
    title: 'Esthétique',
    text: "Développez des compétences pratiques pour exercer et valoriser votre savoir-faire dans les métiers de l'esthétique.",
    tags: ['100 % en ligne', 'Certificat'],
    visuel: { icon: 'sparkles-outline', fond: '#FCE7F3', couleur: '#BE185D' },
  },
  {
    id: 'insertion-pro',
    categorie: 'insertion',
    title: 'Insertion professionnelle',
    text: "CV, lettre de motivation, entretien, réseau : préparez votre entrée sur le marché du travail.",
    tags: ['100 % en ligne', 'Certificat'],
    visuel: { icon: 'briefcase-outline', fond: '#D1FAE5', couleur: '#047857' },
  },
];