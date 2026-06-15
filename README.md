# Radio Amitié 99.2 FM

Site vitrine de l'association **Radio Amitié** — radio associative et interculturelle du
Pays de Montbéliard (99.2 FM). Refonte de l'ancien site SPIP, en **Next.js 16 exporté
statiquement** pour un hébergement **OVH mutualisé**.

## Stack

- Next.js 16 (App Router) · React 19 · TypeScript strict
- Tailwind CSS v4 (CSS-first, `globals.css`)
- Export statique (`output: "export"`) → dossier `out/` déployable par FTP
- Lecteur radio : flux RadioKing + now-playing via l'API RadioKing
- Formulaire : `public/contact.php` → API Resend

## Démarrage

```bash
npm install
npm run dev          # http://localhost:3000 (heap cappée 4 Go)
npm run dev:webpack  # fallback si fuite mémoire Turbopack
```

## Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` | Dev (Turbopack, heap 4 Go) |
| `npm run build` | Build + export statique → `out/` |
| `npm run preview` | Sert `out/` localement (`npx serve`) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run clean` | Purge `.next` et `out` |

## Déploiement

`npm run build` puis envoyer **tout `out/`** (y compris `.htaccess` et `contact.php`)
par FTP à la racine web OVH. Voir **`LIVRAISON.md`** pour le détail (Resend, contenu, SEO).

## Vérification visuelle (optionnel)

```bash
node scripts/serve-out.mjs        # sert out/ sur :4321
# puis Edge headless --remote-debugging-port=9222 + node scripts/shot.mjs <url> <png>
```

---

*Réalisation : [Solid Solution](https://solid-solution.fr).*
