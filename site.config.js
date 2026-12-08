// URL publique du site (ex. https://exemple.fr), utilisée pour l’URL canonique,
// og:url, les images de partage, robots.txt et sitemap.xml.
// Elle vient uniquement de la variable d’environnement SITE_URL, lue au moment du build.
// Tant qu’elle n’est pas définie, aucune URL absolue n’est publiée :
// pas de canonical, pas d’og:url, image de partage en chemin relatif,
// robots.txt sans ligne Sitemap et pas de sitemap.xml.
const raw = (globalThis.process?.env?.SITE_URL || '').trim();

export const SITE_URL = raw ? raw.replace(/\/+$/, '') : '';
