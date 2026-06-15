/**
 * Source unique de vérité pour les informations de Radio Amitié 99.2 FM.
 *
 * L'association (ou Kevin) peut éditer ce fichier pour mettre à jour coordonnées,
 * baseline, navigation, réseaux sociaux, flux radio, etc. sans toucher au reste
 * du code. Garder la structure plate et typée `as const`.
 */

export const siteConfig = {
  // ─── Identité ─────────────────────────────────────────────────────
  name: "Radio Amitié",
  shortName: "Radio Amitié",
  legalName: "Association Radio Amitié",
  frequency: "99.2 FM",
  baseline: "La fréquence de toutes les cultures",
  tagline: "La radio associative et interculturelle du Pays de Montbéliard",
  description:
    "Radio Amitié 99.2 FM — la radio associative et interculturelle du Pays de Montbéliard. Musique, culture, infos locales, reportages et émissions du monde, en direct 24h/24.",

  // ─── URL & locale ────────────────────────────────────────────────
  url: "https://www.radio-amitie.com",
  locale: "fr-FR",
  language: "fr",

  // ─── Flux radio live (RadioKing) ─────────────────────────────────
  // `url` : flux audio direct (MP3) jouable dans une balise <audio>.
  // `nowPlayingApi` : endpoint JSON CORS qui renvoie le titre en cours.
  stream: {
    url: "https://listen.radioking.com/radio/545489/stream/608162",
    nowPlayingApi: "https://api.radioking.io/widget/radio/radio-amitie1/track/current",
    mimeType: "audio/mpeg",
    stationName: "Radio Amitié 99.2 FM",
    defaultNowPlaying: "La fréquence de toutes les cultures — 99.2 FM",
  },

  // ─── Contact ─────────────────────────────────────────────────────
  contact: {
    phone: "+33381954961",
    phoneDisplay: "03 81 95 49 61",
    // TODO association : confirmer l'adresse e-mail de réception du formulaire.
    email: "contact@radio-amitie.com",
    address: "21 rue des Flandres",
    postalCode: "25200",
    city: "Grand-Charmont",
    region: "Bourgogne-Franche-Comté",
    country: "FR",
    countryName: "France",
    // Coordonnées GPS de Grand-Charmont (pour JSON-LD LocalBusiness)
    geo: { lat: 47.5283, lng: 6.8161 },
  },

  // ─── Réseaux sociaux (laisser vide si non utilisé) ───────────────
  social: {
    facebook: "https://www.facebook.com/radioamitie99.2fm/",
    instagram: "https://www.instagram.com/radioamitie99.2fm/",
    soundcloud: "https://soundcloud.com/user-593520415",
    youtube: "",
  },

  // ─── Mentions légales ────────────────────────────────────────────
  legal: {
    status: "Association loi 1901",
    siret: "353 410 616 00042",
    ape: "6010Z",
    publisher: "Habib Doukkar",
    host: {
      name: "OVH SAS",
      address: "2 rue Kellermann, 59100 Roubaix, France",
      phone: "1007",
    },
  },

  // ─── Navigation principale (URLs SPIP historiques préservées) ─────
  navigation: [
    { label: "Accueil", href: "/" },
    { label: "La radio", href: "/-La-radio-" },
    { label: "Programmes", href: "/-Programme-" },
    { label: "Podcasts", href: "/-Rubrique-2-" },
    { label: "Actualités", href: "/-Blog-" },
    { label: "Contact", href: "/-Contact-" },
  ],

  // ─── Navigation footer (légal) ───────────────────────────────────
  footerNavigation: [
    { label: "Mentions légales", href: "/-Mentions-legales-" },
    { label: "Politique de confidentialité", href: "/-Politique-de-confidentialite-" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;

/** Construit une URL absolue canonique à partir d'un chemin. */
export function canonicalUrl(path: string): string {
  const base = siteConfig.url.replace(/\/+$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean === "/" ? "" : clean}`;
}
