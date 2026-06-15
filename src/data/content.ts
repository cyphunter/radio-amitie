/**
 * Copies (textes) des sections de la page d'accueil et CTA transverses.
 * Éditable par l'association sans toucher aux composants.
 */

export const content = {
  hero: {
    eyebrow: "99.2 FM · Pays de Montbéliard",
    // Le mot entre [crochets] est mis en valeur (dégradé) par le composant Hero.
    titleLines: ["La radio de", "[toutes les cultures]"],
    subtitle:
      "Radio associative et interculturelle, sur le 99.2 FM 24h/24. Musiques du monde, infos locales, reportages et émissions qui font vivre le Pays de Montbéliard.",
    ctaPrimary: "Écouter le direct",
    ctaSecondary: "Voir les programmes",
  },

  about: {
    eyebrow: "La radio",
    title: "Une équipe passionnée, une antenne ouverte sur le monde",
    body: [
      "Radio Amitié est une radio associative locale et interculturelle, disponible sur la fréquence 99.2 FM, 24h/24. Nous sommes une équipe passionnée par la musique, la culture et les sujets de société.",
      "De la matinale aux émissions venues du Portugal, de Turquie ou de Kabylie, en passant par le rap, la soul et l'info de proximité : ici, chaque culture a sa fréquence et chaque voix compte.",
    ],
    stats: [
      { value: "99.2", label: "FM en direct" },
      { value: "24/7", label: "à l'antenne" },
      { value: "10+", label: "émissions" },
      { value: "100%", label: "associative" },
    ],
  },

  valeurs: {
    eyebrow: "Notre ADN",
    title: "Ce qui fait Radio Amitié",
    items: [
      {
        title: "Interculturelle",
        text: "Des émissions en plusieurs langues et cultures : la fréquence de toutes les cultures, vraiment.",
        icon: "globe",
      },
      {
        title: "Associative & bénévole",
        text: "Une association loi 1901 portée par des bénévoles passionnés, libres et indépendants.",
        icon: "users",
      },
      {
        title: "Locale",
        text: "L'actualité du Pays de Montbéliard, de Belfort et d'Héricourt, au plus près des acteurs du territoire.",
        icon: "map-pin",
      },
      {
        title: "Engagée",
        text: "Culture, environnement, éducation, lutte contre les discriminations : on donne de la voix.",
        icon: "megaphone",
      },
    ],
  },

  emissions: {
    eyebrow: "L'antenne",
    title: "Nos émissions",
    subtitle:
      "Du lever au coucher, une grille riche et métissée. Magazines, musiques du monde, info locale et chroniques.",
  },

  animateurs: {
    eyebrow: "L'équipe",
    title: "Les voix de l'amitié",
    subtitle:
      "Des bénévoles qui font vivre l'antenne, chacun avec sa culture, son style et sa passion.",
  },

  actus: {
    eyebrow: "Le fil",
    title: "Toute l'actualité",
    subtitle:
      "Événements, rencontres, conférences et coulisses : suivez la vie de Radio Amitié.",
  },

  rejoindre: {
    eyebrow: "Rejoignez-nous",
    title: "Une envie d'antenne ?",
    text: "Vous avez une idée d'émission, un projet à partager ou l'envie de devenir bénévole ? Radio Amitié vous ouvre son micro.",
    ctaPrimary: "Nous contacter",
    ctaSecondary: "03 81 95 49 61",
  },
} as const;

export type Content = typeof content;
