/**
 * Membres du bureau de l'association Radio Amitié (loi 1901).
 * Aucune photo officielle disponible → affichage en cartes monogramme.
 */

export type BureauMembre = {
  id: string;
  name: string;
  role: string;
  accent: "mint" | "emerald" | "lime" | "amber" | "coral";
};

export const bureau: BureauMembre[] = [
  { id: "doukkar", name: "Abdelhabib Doukkar", role: "Président", accent: "mint" },
  { id: "zaouf", name: "Kamel Zaouf", role: "Vice-président", accent: "emerald" },
  { id: "darib", name: "Abdelrahim Darib", role: "Trésorier", accent: "lime" },
  { id: "bensedira", name: "Youssef Bensedira", role: "Trésorier adjoint", accent: "amber" },
  { id: "rhandour", name: "Nadia Rhandour", role: "Secrétaire", accent: "coral" },
  { id: "naim", name: "Saadia Naim", role: "Vice-secrétaire", accent: "mint" },
];
