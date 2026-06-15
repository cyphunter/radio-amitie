/**
 * Grille des émissions de Radio Amitié.
 *
 * `slots` alimente la grille hebdomadaire (jour 0 = lundi … 6 = dimanche).
 * `image` : cover carrée 1:1 dans public/media/emissions/ (ou null → carte icône).
 * `accent` : clé de couleur (mint | emerald | lime | amber | coral).
 */

export type Slot = { day: number; start: string; end: string };

export type Emission = {
  id: string;
  name: string;
  host: string;
  genre: string;
  category: "Magazine" | "Info" | "Société" | "Musique" | "Culture" | "Chronique";
  schedule: string;
  image: string | null;
  icon: string;
  accent: "mint" | "emerald" | "lime" | "amber" | "coral";
  description: string;
  slots: Slot[];
  special?: boolean;
};

export const emissions: Emission[] = [
  {
    id: "la-matinale",
    name: "La Matinale",
    host: "Mouna",
    genre: "Magazine quotidien",
    category: "Magazine",
    schedule: "Lun → Ven · 9h–13h",
    image: "/media/emissions/la-matinale.webp",
    icon: "coffee",
    accent: "mint",
    description:
      "Plein de surprises au quotidien : artistes locaux, invités et rubriques tous thèmes pour bien démarrer la journée.",
    slots: [
      { day: 0, start: "09:00", end: "13:00" },
      { day: 1, start: "09:00", end: "13:00" },
      { day: 2, start: "09:00", end: "13:00" },
      { day: 3, start: "09:00", end: "13:00" },
      { day: 4, start: "09:00", end: "13:00" },
    ],
  },
  {
    id: "journal-local",
    name: "Journal Local",
    host: "Mouna",
    genre: "Info de proximité",
    category: "Info",
    schedule: "Lun → Ven · 11h30 (redif. 12h30 · 13h30 · 18h30)",
    image: null,
    icon: "newspaper",
    accent: "emerald",
    description:
      "L'actu du Pays de Montbéliard, de Belfort et d'Héricourt, à la rencontre des acteurs du territoire.",
    slots: [
      { day: 0, start: "11:30", end: "12:00" },
      { day: 1, start: "11:30", end: "12:00" },
      { day: 2, start: "11:30", end: "12:00" },
      { day: 3, start: "11:30", end: "12:00" },
      { day: 4, start: "11:30", end: "12:00" },
    ],
  },
  {
    id: "reportages",
    name: "Reportages",
    host: "La rédaction",
    genre: "Société & culture",
    category: "Société",
    schedule: "Tous les jours · 8h17 · 9h17 · 10h17 · 15h17 · 17h17 · 19h17 · 21h17 · 23h17",
    image: null,
    icon: "mic",
    accent: "amber",
    description:
      "Culture, environnement, discriminations, éducation, développement local : nos reportages au cœur du réel.",
    slots: [],
    special: true,
  },
  {
    id: "la-braise",
    name: "La Braise",
    host: "Andy, Mohammed & Lionel",
    genre: "Rap FR & US",
    category: "Musique",
    schedule: "Mardi · 20h–22h",
    image: "/media/emissions/la-braise.webp",
    icon: "flame",
    accent: "coral",
    description:
      "L'actualité du rap français et américain, et un coup de projecteur sur la scène rap locale.",
    slots: [{ day: 1, start: "20:00", end: "22:00" }],
  },
  {
    id: "on-resout-les-problemes",
    name: "On résout les problèmes",
    host: "La chronique",
    genre: "Chronique",
    category: "Chronique",
    schedule: "Mardi · un mardi sur deux",
    image: null,
    icon: "lightbulb",
    accent: "lime",
    description:
      "La chronique qui prend les galères du quotidien à bras-le-corps, avec bonne humeur et bon sens.",
    slots: [],
    special: true,
  },
  {
    id: "assirem",
    name: "Assirem",
    host: "Kheira",
    genre: "Culture kabyle",
    category: "Culture",
    schedule: "Mercredi · 17h–19h",
    image: "/media/emissions/assirem.webp",
    icon: "music",
    accent: "lime",
    description:
      "Émission spéciale kabyle : musiques, langue et culture amazighes au rendez-vous.",
    slots: [{ day: 2, start: "17:00", end: "19:00" }],
  },
  {
    id: "sivalsi",
    name: "Sivalsi",
    host: "Nurgul",
    genre: "Émission turque",
    category: "Culture",
    schedule: "Mercredi · 19h–21h",
    image: "/media/emissions/sivalsi.webp",
    icon: "music",
    accent: "amber",
    description: "Émission turque : musiques, actualités et culture, en direct depuis le studio.",
    slots: [{ day: 2, start: "19:00", end: "21:00" }],
  },
  {
    id: "tempo-para-tudo",
    name: "Tempo Para Tudo",
    host: "Antonio",
    genre: "Sons du Portugal",
    category: "Culture",
    schedule: "Dimanche · 10h–13h",
    image: "/media/emissions/tempo-para-tudo.webp",
    icon: "music",
    accent: "coral",
    description: "Les tubes incontournables du Portugal, pour un dimanche aux couleurs lusophones.",
    slots: [{ day: 6, start: "10:00", end: "13:00" }],
  },
  {
    id: "soul-kitchen",
    name: "Soul Kitchen",
    host: "Deejay AGE",
    genre: "Soul, funk & groove",
    category: "Musique",
    schedule: "Programmation spéciale",
    image: "/media/emissions/soul-kitchen.webp",
    icon: "disc",
    accent: "mint",
    description: "Cooked for you by Deejay AGE : une sélection soul, funk et groove qui réchauffe.",
    slots: [],
    special: true,
  },
  {
    id: "los-pasos-de-medussa",
    name: "Los Pasos de Medussa",
    host: "Medussa",
    genre: "Sélection musicale",
    category: "Musique",
    schedule: "Programmation spéciale",
    image: "/media/emissions/los-pasos.webp",
    icon: "disc",
    accent: "emerald",
    description: "La sélection musicale de Medussa, entre découvertes et coups de cœur.",
    slots: [],
    special: true,
  },
];

/** Jours de la semaine pour la grille (index 0 = lundi). */
export const DAYS = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"] as const;
export const DAYS_SHORT = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"] as const;
