export type Temoignage = {
  nom: string;
  pays: string;
  texte: string;
  exemple?: boolean; // true = témoignage provisoire, à remplacer avant la mise en ligne
};

export const TEMOIGNAGES: Temoignage[] = [
  {
    nom: 'Roxy',
    pays: "Côte d'Ivoire",
    texte:
      "Grâce à ProformAfrik, j'ai clarifié mon projet d'étude, renforcé mon argumentaire et préparé mon entretien Campus France avec confiance. Aujourd'hui, mon projet est validé et je poursuis mon parcours avec sérénité.",
  },
  {
    nom: '[Prénom]',
    pays: '[Pays]',
    texte:
      "[EXEMPLE – à remplacer par un vrai témoignage] La formation m'a permis d'acquérir des compétences concrètes que j'utilise aujourd'hui dans mon activité.",
    exemple: true,
  },
  {
    nom: '[Prénom]',
    pays: '[Pays]',
    texte:
      "[EXEMPLE – à remplacer par un vrai témoignage] L'accompagnement m'a aidé à préparer mon arrivée en France, du dossier jusqu'à l'installation.",
    exemple: true,
  },
];