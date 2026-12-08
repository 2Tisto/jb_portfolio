// URL publique du site, utilisée pour l’URL canonique, og:url, les images de partage,
// robots.txt et sitemap.xml. À remplacer par le domaine de production définitif
// (ou à surcharger avec la variable d’environnement SITE_URL au moment du build).
export const SITE_URL = (globalThis.process?.env?.SITE_URL || 'https://jb-portfolio.vercel.app').replace(/\/+$/, '');
