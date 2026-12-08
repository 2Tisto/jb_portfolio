// URL publique du site (ex. https://exemple.fr), utilisée pour l’URL canonique,
// og:url, les images de partage, robots.txt et sitemap.xml.
// Par défaut : https://jbportfolio-tau.vercel.app (portfolio en production).
// La variable d’environnement SITE_URL, lue au moment du build, est prioritaire.
// Si l’URL est vide, aucune URL absolue n’est publiée :
// pas de canonical, pas d’og:url, image de partage en chemin relatif,
// robots.txt sans ligne Sitemap et pas de sitemap.xml.
const DEFAULT_SITE_URL = 'https://jbportfolio-tau.vercel.app';
const raw = (globalThis.process?.env?.SITE_URL || DEFAULT_SITE_URL).trim();

export const SITE_URL = raw ? raw.replace(/\/+$/, '') : '';
