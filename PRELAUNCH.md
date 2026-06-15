# Checklist pré-livraison — Radio Amitié 99.2 FM

## Build & qualité code
- [x] `npm run typecheck` → 0 erreur
- [x] `npm run lint` → 0 erreur / 0 warning
- [x] `npm run build` → export `out/` généré (42 pages : 8 pages + 30 articles + sitemap + robots)
- [x] Aucune lib interdite (sharp, framer, prisma…) ; images en `.webp` via ffmpeg

## Contenu & SEO
- [x] URLs SPIP historiques préservées (`/-La-radio-`, `/-Programme-`, articles…)
- [x] 43 actualités reprises (titres, dates, textes, images)
- [x] 1 seul `<h1>` par page, hiérarchie cohérente
- [x] `Metadata` + canonical + OpenGraph/Twitter sur chaque page
- [x] JSON-LD : RadioStation, BreadcrumbList, NewsArticle
- [x] `sitemap.xml` + `robots.txt` dynamiques
- [x] `alt` sur toutes les images signifiantes
- [ ] Sitemap soumis à Google Search Console + Bing

## Design & accessibilité
- [x] Thème Radio Amitié (dark + dégradé menthe→citron), responsive mobile→desktop
- [x] Contrastes AA, focus visible, navigation clavier
- [x] `prefers-reduced-motion` respecté (animations CSS neutralisées)
- [x] Aucun marquee ; pas de backdrop-blur sur le header fixe
- [x] Pages 404 / 500 personnalisées

## Technique OVH
- [x] `output: "export"` + `images.unoptimized`
- [x] `.htaccess` : URLs propres, HTTPS, **en-têtes sécurité (CSP, HSTS, X-Frame-Options,
      X-Content-Type-Options, Referrer-Policy, Permissions-Policy)**, cache, gzip, 404
- [x] `public/health.json` pour le monitoring
- [ ] Tester l'envoi FTP réel + vérifier `securityheaders.com` → A/A+
- [ ] Lighthouse mobile ≥ 95 (à mesurer sur l'URL de prod)

## Lecteur & formulaire
- [x] Flux RadioKing fonctionnel + now-playing (titre/pochette) testé
- [x] Honeypot `amitie_hp` + validation Zod côté client + validation PHP côté serveur
- [ ] `contact.secrets.php` créé sur OVH (clé Resend) + domaine vérifié sur Resend
- [ ] Test d'un envoi réel du formulaire en production

## Légal (France / RGPD)
- [x] Mentions légales (SIRET 353 410 616 00042, APE 6010Z, dir. publication, hébergeur OVH)
- [x] Politique de confidentialité RGPD (données, durée, droits, CNIL)
- [x] Case RGPD non pré-cochée + lien vers la politique
- [x] Pas de bandeau cookies nécessaire (site statique sans traceur)

## À confirmer avec l'association
- [ ] Adresse e-mail de réception du formulaire (`contact@radio-amitie.com` ?)
- [ ] Exactitude des horaires/émissions et de la composition du bureau
