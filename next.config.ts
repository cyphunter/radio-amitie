import type { NextConfig } from "next";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/**
 * Radio Amitié — export 100 % statique pour OVH (hébergement mutualisé).
 *
 *  - `output: "export"`        → génère un dossier `out/` de fichiers statiques,
 *                                déployable par FTP sur OVH (Apache). Zéro Node serveur.
 *  - `images.unoptimized`      → pas d'optimiseur runtime (les images sont
 *                                pré-dimensionnées en .webp dans public/media).
 *  - `trailingSlash: false`    → URLs SPIP historiques préservées (`/-La-radio-`,
 *                                articles à la racine). Le `.htaccess` sert les
 *                                `.html` sans extension (cf. public/.htaccess).
 *
 * Les en-têtes de sécurité (CSP, HSTS…) ne passent PAS par next.config en export :
 * ils sont définis dans `public/.htaccess` (servi par Apache d'OVH).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  reactStrictMode: true,
  poweredByHeader: false,
  // Empêche Turbopack de remonter chercher un lockfile parent dans freelance/
  turbopack: { root: projectRoot },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
