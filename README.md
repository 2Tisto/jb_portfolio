# Portfolio — Jean-Baptiste Vignonfodo

Site portfolio personnel, en français, d’un étudiant en cybersécurité orienté Red Team.

## Stack

- [React](https://react.dev) 19
- [Vite](https://vite.dev) 8
- [Tailwind CSS](https://tailwindcss.com) 4
- [lucide-react](https://lucide.dev) pour les icônes
- Polices Bricolage Grotesque, Geist et Geist Mono hébergées localement via [@fontsource](https://fontsource.org)

## Scripts

| Commande          | Rôle                                              |
| ----------------- | ------------------------------------------------- |
| `npm ci`          | Installe les dépendances à partir du lockfile     |
| `npm run dev`     | Lance le serveur de développement                 |
| `npm run build`   | Génère le site de production dans `dist/`         |
| `npm run preview` | Sert le build de `dist/` en local, avec les en-têtes de sécurité de `vercel.json` |
| `npm run lint`    | Vérifie le code avec ESLint                       |

## Contenu

Les textes, projets et liens sont centralisés dans `src/data/site.js`. Un champ vide
(LinkedIn, CV, dépôt, démo, write-up) masque l’élément correspondant. Les sections
« Certificats & CTF » et « Write-ups » n’apparaissent que si leurs listes contiennent
des entrées.

## URL publique du site (`SITE_URL`)

L’URL publique sert à l’URL canonique, à `og:url`, aux images de partage
(en URL absolue), à `robots.txt` et à `sitemap.xml`.

Par défaut, c’est `https://jbportfolio-tau.vercel.app` (voir `site.config.js`). La
variable d’environnement `SITE_URL`, lue au moment du build, est prioritaire.

Si l’URL est vide :

- pas de balise canonique, pas d’`og:url` ni d’URL dans les données structurées ;
- image de partage en chemin relatif (`/og.png`) ;
- `robots.txt` sans ligne `Sitemap` ;
- pas de `sitemap.xml`.

## Déploiement sur Vercel

Le fichier `vercel.json` configure le framework (Vite), la commande de build, le dossier
de sortie (`dist`) et les en-têtes de sécurité (Content-Security-Policy,
X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options).

1. Importer le dépôt dans Vercel.
2. Facultatif : pour utiliser une autre URL publique, ajouter la variable
   d’environnement `SITE_URL` dans les paramètres du projet, puis relancer un
   déploiement.
