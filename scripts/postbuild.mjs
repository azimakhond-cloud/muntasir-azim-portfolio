/**
 * Runs after `vite build`.
 *  1. Writes a copy of dist/index.html for every route (dist/about/index.html, ...)
 *     with that route's own <title>, description, Open Graph and Twitter tags,
 *     so search engines and social previews see the right metadata without running JavaScript.
 *     (Page body content is still rendered by React in the browser.)
 *  2. Writes sitemap.xml and robots.txt using your site address (VITE_SITE_URL).
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { ui, site } from '../src/data/portfolioData.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')

// Read VITE_SITE_URL from the environment or from a local .env file.
// Priority: VITE_SITE_URL, then Netlify's automatic URL variable, then a local .env file.
let siteUrl = (process.env.VITE_SITE_URL || process.env.URL || '').trim()
if (!siteUrl && existsSync(join(root, '.env'))) {
  const m = readFileSync(join(root, '.env'), 'utf8').match(/^VITE_SITE_URL=(.*)$/m)
  if (m) siteUrl = m[1].trim()
}
siteUrl = siteUrl.replace(/\/$/, '')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const abs = (p) => (siteUrl ? `${siteUrl}${p}` : p)

const template = readFileSync(join(dist, 'index.html'), 'utf8')
const startTag = '<!-- SEO_START'
const endTag = '<!-- SEO_END -->'
const start = template.indexOf(startTag)
const end = template.indexOf(endTag) + endTag.length
if (start < 0 || end < endTag.length) throw new Error('SEO markers not found in index.html')

function head(route) {
  const seo = ui.en.seo[route.key]
  const url = abs(route.path === '/' ? '/' : route.path)
  return [
    `<!-- SEO_START -->`,
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    siteUrl ? `<link rel="canonical" href="${esc(url)}" />` : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Muntasir Azim" />`,
    siteUrl ? `<meta property="og:url" content="${esc(url)}" />` : '',
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:image" content="${esc(abs(site.ogImage))}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:locale" content="en_US" />`,
    `<meta property="og:locale:alternate" content="bn_BD" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${esc(abs(site.ogImage))}" />`,
    `<!-- SEO_END -->`,
  ].filter(Boolean).join('\n    ')
}

for (const route of site.routes) {
  const html = template.slice(0, start) + head(route) + template.slice(end)
  if (route.path === '/') {
    writeFileSync(join(dist, 'index.html'), html)
  } else {
    const dir = join(dist, route.path)
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, 'index.html'), html)
  }
}

// sitemap.xml and robots.txt
if (siteUrl) {
  const urls = site.routes
    .map((r) => `  <url><loc>${siteUrl}${r.path === '/' ? '/' : r.path}</loc></url>`)
    .join('\n')
  writeFileSync(
    join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
  writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
  console.log(`postbuild: ${site.routes.length} routes pre-rendered; sitemap.xml and canonical URLs use ${siteUrl}`)
} else {
  console.warn('postbuild: no site address found (VITE_SITE_URL, or Netlify URL), so sitemap.xml is empty and canonical URLs are skipped. Set VITE_SITE_URL and redeploy.')
}
