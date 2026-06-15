/**
 * Équipe d'animatrices et animateurs bénévoles de Radio Amitié.
 * `accent` pilote la couleur du monogramme ; `emissionId` relie à la grille.
 */

export type Animateur = {
  id: string;
  name: string;
  show: string;
  tag: string;
  accent: "mint" | "emerald" | "lime" | "amber" | "coral";
  emissionId?: string;
};

export const animateurs: Animateur[] = [
  { id: "mouna", name: "Mouna", show: "La Matinale · Journal Local", tag: "Magazine & info", accent: "mint", emissionId: "la-matinale" },
  { id: "nurgul", name: "Nurgul", show: "Sivalsi", tag: "Culture turque", accent: "amber", emissionId: "sivalsi" },
  { id: "antonio", name: "Antonio", show: "Tempo Para Tudo", tag: "Sons du Portugal", accent: "coral", emissionId: "tempo-para-tudo" },
  { id: "kheira", name: "Kheira", show: "Assirem", tag: "Culture kabyle", accent: "lime", emissionId: "assirem" },
  { id: "andy", name: "Andy", show: "La Braise", tag: "Rap FR & US", accent: "coral", emissionId: "la-braise" },
  { id: "mohammed", name: "Mohammed", show: "La Braise", tag: "Rap FR & US", accent: "emerald", emissionId: "la-braise" },
  { id: "lionel", name: "Lionel", show: "La Braise", tag: "Rap FR & US", accent: "mint", emissionId: "la-braise" },
  { id: "medussa", name: "Medussa", show: "Los Pasos de Medussa", tag: "Sélection musicale", accent: "emerald", emissionId: "los-pasos-de-medussa" },
  { id: "deejay-age", name: "Deejay AGE", show: "Soul Kitchen", tag: "Soul, funk & groove", accent: "amber", emissionId: "soul-kitchen" },
];
