# Radio Amitié 99.2 FM — instructions Claude (spécifiques projet)

> Règles agence : voir `../CLAUDE.md` à la racine de `freelance/`.
> Référence détaillée : voir `../CONVENTIONS.md`.

## Identité du projet

- **Client** : Association Radio Amitié (loi 1901), Grand-Charmont (25)
- **Activité** : Radio associative interculturelle locale, 99.2 FM, 24h/24, Pays de Montbéliard
- **Site** : `https://www.radio-amitie.com`
- **SITE_ID** : `amitie` (utilisé pour le honeypot `amitie_hp` ; pas de DB)
- **Type** : **showcase pur** — AUCUNE base de données ni auth
- **Refonte de** : l'ancien site SPIP `radio-amitie.com` (agence UEBU)

## ⚠️ Hébergement : OVH mutualisé — EXPORT STATIQUE (pas Cloudflare)

- **`next.config.ts` → `output: "export"`** : `npm run build` génère un dossier `out/`
  100 % statique, déployé par **FTP** sur OVH (Apache). Aucun Node serveur.
- **`images.unoptimized: true`** (pas d'optimiseur runtime ; images pré-dimensionnées).
- **`public/.htaccess`** porte tout ce que next.config ne peut pas faire en statique :
  réécriture des URLs propres (sert les `.html` sans extension), en-têtes de sécurité
  (CSP, HSTS…), cache, gzip, HTTPS, 404. **C'est lui qui préserve les URLs SPIP.**
- **URLs historiques SPIP conservées** pour le SEO : `/-La-radio-`, `/-Programme-`,
  `/-Rubrique-2-` (podcasts), `/-Blog-`, `/-Contact-`, `/-Mentions-legales-`,
  `/-Politique-de-confidentialite-`, et les articles à la racine (`/<slug>`).
- **Formulaire de contact** : `public/contact.php` relaie vers l'API **Resend**.
  La clé vit dans `public/contact.secrets.php` (gitignored, à créer sur le serveur).

## Direction artistique

- **Thème** : « Onde vivante / Fréquence des cultures » — dark + dégradé menthe→citron
  (repris du logo), chaleur ambre/corail pour la diversité. Pas de synthwave.
- **Direction SOBRE / éditoriale (v2, refonte demandée par Kevin)** : registre « presse + régie
  broadcast ». Coins quasi droits (tokens `--radius-*` = 2-4px ; seuls les contrôles ronds —
  play/mute/avatars/thumb — restent `rounded-full`). **Zéro glow / aurora / halo / card-edge dégradé** :
  bordures hairline `--color-line`, surfaces mates, `--shadow-*` neutres. Le dégradé `--grad-brand`
  est RÉSERVÉ au texte vedette de grande taille (H1, `[crochets]` des `SectionHeading`, logo) + au
  VU-mètre — jamais en fond/bordure/glow. `.card-edge` = panneau sobre + UNIQUE filet 2px en tête.
- **Hero éditorial** (`hero.tsx` + `hero-live-panel.tsx`) : fond uni (pas de photo plein cadre →
  le mot dégradé « toutes les cultures » est enfin LISIBLE, souligné via `.onde-underline`), ours/
  masthead, grille 12 col, panneau « EN DIRECT » type régie (registre mono, now-playing, VU, play),
  photo studio contenue + légende. H1 = LCP texte (plus de preload image). `text-wrap:normal` forcé
  sur le H1 (la base met `balance` sur tous les h1, ce qui cassait le wrap mobile).
- **Palette** (tokens dans `globals.css`) : fond `#070b0a`, menthe `#3BE5AA`,
  émeraude `#2DDFBE`, teal `#1ABC9C`, citron `#85F973`, ambre `#FFC24B`, ON-AIR `#FF4D5E`.
- **Polices** : Sora (display), Inter (texte), Space Grotesk (console) — cf. `layout.tsx`.
- **Logo** : recréé en CSS (`ui/logo.tsx`). Le PNG d'origine sert au JSON-LD et aux icônes.
- **Animations** : 100 % CSS (reveals IntersectionObserver, aurores, égaliseur, soundwave) +
  canvas du visualizer. ZÉRO lib motion. `prefers-reduced-motion` respecté partout.
  **Aucun marquee** (règle agence). **Pas de backdrop-blur sur le header fixe** (retour Kevin).

## Lecteur radio (RadioKing)

- Flux direct : `siteConfig.stream.url` = `https://listen.radioking.com/radio/545489/stream/608162`.
- **Now-playing** : `player-provider.tsx` interroge `siteConfig.stream.nowPlayingApi`
  (`https://api.radioking.io/widget/radio/radio-amitie1/track/current`) toutes les 20 s et
  affiche artiste — titre + pochette dans le lecteur (même avant lecture). CORS OK.
- La CSP du `.htaccess` autorise `media-src listen.radioking.com`,
  `connect-src api.radioking.io`, `img-src image.radioking.io`.

## Sources de contenu client-éditables

- **`src/lib/site-config.ts`** — identité, contact, social, flux radio, navigation
- **`src/data/content.ts`** — copies de la page d'accueil
- **`src/data/programmes.ts`** — grille des émissions (+ covers `public/media/emissions/`)
- **`src/data/animateurs.ts`** / **`src/data/bureau.ts`** — équipe (monogrammes, pas de photos)
- **`src/data/podcasts.ts`** — 4 catégories (à venir)
- **`src/data/articles.ts`** — 43 actualités reprises du SPIP (généré par scrape, éditable)

## Points d'attention

- **Images** : pré-optimisées en `.webp` via **ffmpeg/libwebp** (sharp interdit). Sources brutes
  non livrées. Loader `next/image` désactivé (unoptimized).
- **Articles** : contenu repris mot pour mot de l'ancien SPIP, assaini à la génération.
  Chaque article garde son URL historique (route dynamique `app/[slug]/`).
- **E-mail de contact** (`contact.email`) = `contact@radio-amitie.com` → **À CONFIRMER**
  avec l'association (l'ancien site n'affichait pas d'e-mail public).
