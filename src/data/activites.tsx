export type Activite = {
  id: string;
  titre: string;
  categorie: string;
  lieu: string;
  description: string;
  capacite: number;
  inscrits: number;
};

export const activites: Activite[] = [
  {
    id: "a1",
    titre: "Atelier Expo",
    categorie: "atelier",
    lieu: "Salle informatique",
    description:
      "Atelier de découverte du développement avec Expo et React Native.",
    capacite: 12,
    inscrits: 9,
  },
  {
    id: "a2",
    titre: "Initiation Git",
    categorie: "atelier",
    lieu: "Salle 12",
    description: "Initiation à la gestion de versions avec Git et GitHub.",
    capacite: 18,
    inscrits: 18,
  },
  {
    id: "a3",
    titre: "Conférence IA",
    categorie: "conference",
    lieu: "Amphithéâtre",
    description:
      "Conférence sur les nouvelles technologies et l'intelligence artificielle.",
    capacite: 60,
    inscrits: 45,
  },
  {
    id: "a4",
    titre: "Visite laboratoire",
    categorie: "visite",
    lieu: "Laboratoire informatique",
    description: "Visite et découverte des équipements du laboratoire.",
    capacite: 15,
    inscrits: 12,
  },
  {
    id: "a5",
    titre: "UX mobile",
    categorie: "atelier",
    lieu: "Salle 8",
    description: "Atelier consacré à la conception des interfaces mobiles.",
    capacite: 20,
    inscrits: 11,
  },
  {
    id: "a6",
    titre: "Forum stages",
    categorie: "forum",
    lieu: "FSA Ouarzazate",
    description:
      "Rencontre avec des entreprises et découverte des opportunités de stages.",
    capacite: 80,
    inscrits: 70,
  },
];
