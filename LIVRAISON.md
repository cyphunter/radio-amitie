# Livraison — Radio Amitié 99.2 FM

Site vitrine de la radio associative Radio Amitié, refonte du site SPIP existant.
**Next.js 16 exporté en site 100 % statique**, hébergé sur **OVH mutualisé** (Apache + PHP).

---

## 1. Ce qui a été livré

- 8 pages aux **URLs historiques préservées** (SEO) : Accueil, La radio (`/-La-radio-`),
  Programmes (`/-Programme-`), Podcasts (`/-Rubrique-2-`), Actualités (`/-Blog-`),
  Contact (`/-Contact-`), Mentions légales, Politique de confidentialité.
- **43 articles** repris de l'ancien site (contenu, dates et images), chacun à son URL.
- **Lecteur radio en direct** (flux RadioKing) avec titre en cours + pochette, présent
  sur toutes les pages.
- Design responsive, animé, accessible (WCAG AA), SEO complet (JSON-LD, sitemap, OpenGraph).
- Formulaire de contact relié à l'e-mail de l'association via Resend.

---

## 2. Mettre le site en ligne sur OVH (déploiement)

> À refaire à chaque mise à jour de contenu.

1. **Générer le site** (sur le poste de dev) :
   ```bash
   npm install      # la première fois
   npm run build    # crée le dossier out/
   ```
2. **Envoyer le contenu de `out/` par FTP** à la racine web d'OVH
   (généralement le dossier `www/`). Outils : FileZilla, ou l'explorateur FTP d'OVH.
   - Envoyez **tout le contenu** de `out/` (y compris le fichier caché **`.htaccess`**
     et `contact.php` — activez « afficher les fichiers cachés » dans FileZilla).
3. **Vérifier** : ouvrez `https://www.radio-amitie.com` puis testez quelques pages
   (`/-Programme-`, un article, `/-Contact-`).

> Le fichier `.htaccess` fait tout le travail côté serveur (URLs propres, HTTPS,
> sécurité, cache). Ne pas le supprimer.

---

## 3. Activer le formulaire de contact (Resend)

Le formulaire fonctionne via un petit script PHP (`contact.php`) qui envoie l'e-mail
avec **Resend**. Tant qu'il n'est pas configuré, le formulaire affiche une erreur claire.

1. Créer un compte gratuit sur **https://resend.com** (3000 e-mails/mois offerts).
2. **Vérifier le domaine** `radio-amitie.com` dans Resend (ajout de 2-3 lignes DNS chez OVH)
   pour pouvoir envoyer depuis `contact@radio-amitie.com`.
3. Générer une **clé API**.
4. Copier le fichier `contact.secrets.example.php` en **`contact.secrets.php`**, y coller
   la clé et le destinataire, puis le **déposer sur OVH à côté de `contact.php`** (racine web).
   ```php
   define('RA_RESEND_KEY', 're_xxxxxxxxxxxx');
   define('RA_MAIL_TO',    'contact@radio-amitie.com');
   define('RA_MAIL_FROM',  'Radio Amitié <contact@radio-amitie.com>');
   ```

> ⚠️ Ne jamais commiter `contact.secrets.php` (il contient la clé). Le `.htaccess`
> en bloque déjà l'accès public.

---

## 4. Modifier le contenu (sans casser le site)

Tout le contenu éditable est dans des fichiers texte clairs, puis on relance `npm run build`.

| Quoi | Fichier |
|---|---|
| Nom, coordonnées, téléphone, réseaux, **URL du flux** | `src/lib/site-config.ts` |
| Textes de la page d'accueil | `src/data/content.ts` |
| Grille des émissions (horaires, animateurs) | `src/data/programmes.ts` |
| Équipe (animateurs / bureau) | `src/data/animateurs.ts`, `src/data/bureau.ts` |
| Actualités / articles | `src/data/articles.ts` |
| Catégories de podcasts | `src/data/podcasts.ts` |

Pour ajouter une **image d'émission**, déposer un `.webp` carré dans
`public/media/emissions/` et renseigner son chemin dans `programmes.ts`.

---

## 5. Le flux radio

- Flux direct (RadioKing) : `https://listen.radioking.com/radio/545489/stream/608162`
  (dans `site-config.ts`). Le titre en cours est récupéré automatiquement.
- Si la radio change de prestataire de streaming, mettre à jour `stream.url`
  et `stream.nowPlayingApi` dans `site-config.ts`, et adapter la CSP du `.htaccess`
  (domaines `media-src` / `connect-src` / `img-src`).

---

## 6. SEO — après la mise en ligne

- Soumettre `https://www.radio-amitie.com/sitemap.xml` à **Google Search Console**
  et **Bing Webmaster Tools**.
- Comme les URLs sont identiques à l'ancien site, le référencement est conservé.

---

## 7. Points à confirmer / à finaliser

- [ ] **E-mail de contact** : vérifier `contact@radio-amitie.com` (l'ancien site n'en
      affichait pas) — ajuster `site-config.ts` et `contact.secrets.php` si besoin.
- [ ] Créer le compte Resend + vérifier le domaine (section 3).
- [ ] Activer un monitoring d'uptime (UptimeRobot/BetterStack) sur `/` ou `/health.json`.

---

## 8. En cas de problème

- **Le site ne s'affiche pas / erreur 500** : vérifier que le `.htaccess` a bien été
  envoyé et que le module `mod_rewrite` est actif (il l'est par défaut sur OVH).
- **Les pages internes renvoient 404** : c'est le `.htaccess` qui manque — le ré-uploader.
- **Le formulaire échoue** : `contact.secrets.php` absent ou clé Resend invalide.
- **Restaurer une version** : reconserver l'ancien dossier `out/` ; le redéployer par FTP.

---

*Réalisation : [Solid Solution](https://solid-solution.fr).*
