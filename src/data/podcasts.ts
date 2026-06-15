/**
 * Catégories de podcasts (réécoute à la demande).
 * Le contenu arrive bientôt — en attendant, le SoundCloud officiel prend le relais.
 */

export type PodcastCategorie = {
  id: string;
  title: string;
  text: string;
  icon: string;
  accent: "mint" | "emerald" | "lime" | "amber" | "coral";
};

export const podcastCategories: PodcastCategorie[] = [
  {
    id: "emissions",
    title: "Émissions",
    text: "Retrouvez bientôt nos émissions en réécoute, quand vous voulez, où vous voulez.",
    icon: "radio",
    accent: "mint",
  },
  {
    id: "musiques",
    title: "Musiques",
    text: "Bientôt : nos sessions, mixes et sélections musicales en podcast.",
    icon: "music",
    accent: "lime",
  },
  {
    id: "reportages",
    title: "Reportages",
    text: "Bientôt : nos reportages et chroniques de terrain à réécouter.",
    icon: "mic",
    accent: "amber",
  },
  {
    id: "conferences",
    title: "Conférences",
    text: "Bientôt : nos conférences et rencontres enregistrées, en intégralité.",
    icon: "presentation",
    accent: "coral",
  },
];
