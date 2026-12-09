import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { SITE_URL } from './site.config.js'

// Injecte l’URL publique du site dans index.html et génère robots.txt
// (et sitemap.xml seulement si SITE_URL est définie).
function siteUrl() {
  return {
    name: 'site-url',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        if (SITE_URL) {
          return html
            .replace(/\s*<!-- site-url:(start|end) -->/g, '')
            .replaceAll('__SITE_URL__', SITE_URL)
        }
        return html
          .replace(/\s*<!-- site-url:start -->[\s\S]*?<!-- site-url:end -->/g, '')
          .replaceAll('__SITE_URL__', '')
      },
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: SITE_URL
          ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`
          : `User-agent: *\nAllow: /\n`,
      })
      if (SITE_URL) {
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${SITE_URL}/</loc>\n  </url>\n</urlset>\n`,
        })
      }
    },
  }
}

// Précharge la police des titres (Bricolage Grotesque 800, sous-ensemble latin) au build.
function preloadTitleFont() {
  return {
    name: 'preload-title-font',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const file = Object.keys(ctx.bundle ?? {}).find((name) =>
          /bricolage-grotesque-latin-800-normal-.*\.woff2$/.test(name),
        )
        if (!file) return html
        const tag = `    <link rel="preload" as="font" type="font/woff2" crossorigin href="/${file}" />\n`
        return html.replace('  </head>', `${tag}  </head>`)
      },
    },
  }
}

// Mêmes en-têtes qu’en production (vercel.json) pour `vite preview`.
const vercel = JSON.parse(readFileSync(new URL('./vercel.json', import.meta.url), 'utf8'))
const previewHeaders = Object.fromEntries(
  vercel.headers.flatMap((rule) => rule.headers).map(({ key, value }) => [key, value]),
)

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), siteUrl(), preloadTitleFont()],
  preview: { headers: previewHeaders },
})
