# Fix report

## What was audited
package.json and package-lock.json, Vite and Tailwind config, all components and the six pages, routing, data file, images, EmailJS code, SEO script, sitemap, Netlify config, `.gitignore`, `.env.example`, README.

## What was wrong, and what changed
| Problem found | Change |
|---|---|
| README said "Node.js 20 or newer", which is wrong for Vite 8 (needs 20.19+ or 22.12+). No Node pin or `engines` field. | README corrected; `engines` added to `package.json`; `.nvmrc` (22) added; Netlify already used Node 22 and is kept. |
| `sitemap.xml` was empty unless `VITE_SITE_URL` was set by hand, so the first deploy shipped an empty sitemap and no canonical URLs. | Build now falls back to the address Netlify provides automatically (`URL`). Sitemap with the 6 pages, canonical and `og:url` are filled from the first deploy; `VITE_SITE_URL` still overrides (custom domain). |
| `og-image.jpg` was a square copy of the profile photo (900x900), bad for social previews. | Replaced with a 1200x630 card made from your real photo plus your name and title. Added `og:image:width/height` and locale tags. |
| `.gitignore` did not cover `.env.*` variants. | Now ignores `.env`, `.env.local`, `.env.*` and keeps `.env.example`. |
| Unknown URLs showed the 404 page but could be indexed (served with status 200 by the SPA fallback). | 404 page now adds `noindex`. |
| `projects = []`, so the gallery had no work to display. | Added 10 supplied image assets and bilingual project entries. Updated card/modal image fitting so portrait and landscape artwork stays visible without aggressive cropping. |

Unchanged on purpose: design, animations, pages, components, dependency versions, EmailJS code (variables `from_name`, `from_email`, `reply_to`, `subject`, `message` already match; no private key; honest "not connected" state when keys are missing).

## Needs your input
1. Project images, details and Drive links (see `PROJECT_ASSETS_NEEDED.md`).
2. EmailJS Service ID, Template ID, Public Key (README section 2). Delivery is **not tested**; it needs your credentials. Send one real test message after setup.
3. Optional: custom domain (set `VITE_SITE_URL`), CV PDF, college names for SSC/HSC.

## Verification (actually run in this environment, Node 22.24.0)
- `npm ci` (from the included `package-lock.json`): **succeeded**, 0 vulnerabilities reported.
- `npm run build`: **succeeded**. With a site address set (simulated Netlify `URL`), the build wrote 6 route pages, a 6-URL `sitemap.xml`, `robots.txt` with the sitemap line, and canonical URLs. Without any address it still builds and prints a clear warning.
- `npm run preview` (production build) tested in a real browser (Chromium via Playwright): all 6 routes plus the 404 page; refresh on each of the 5 sub-routes; English/Bangla switch and saved language; dark/light switch and saved theme; mobile menu at 360 px; no horizontal overflow on desktop or 360 px mobile; profile photo loads; WhatsApp link points to wa.me/8801309897922; Back to Top appears after scrolling; form validation in Bangla; the form's honest "not connected" error when no keys are set; no failed requests (the only console errors are Google Fonts, which the test sandbox cannot reach); 404 page has `noindex`.
- Project filters, details modal (Escape, outside click, focus, Drive link in a new tab) and Home featured projects were tested earlier with temporary sample entries on the same components; they were **not** re-run on this final build because the data file has no projects.
- **Not tested:** EmailJS delivery (needs your keys), Netlify itself, the live Google Drive links, real Google Fonts rendering.


## Portfolio gallery update (20 December 2026)
- Added 10 supplied WebP images under `public/images/projects/`.
- Added 10 bilingual Graphic Design project entries with categories, titles, descriptions, objectives and role labels.
- Marked three entries as featured for the Home page.
- Preserved the existing routes, filters, modal, theme, language and deployment configuration.
- Some supplied images visibly contain placeholder copy or third-party branding/characters. They are presented with neutral concept/practice descriptions; confirm you have permission and that each image is genuinely your work before presenting it as client work.
- Verification in this update: all 10 project image paths exist; `src/data/portfolioData.js` passes `node --check`. A fresh `npm ci` did not complete within the available execution window, so a fresh production build was not verified in this update.
