# Muntasir Azim: Portfolio Website

Bilingual (English / Bangla), multi-page portfolio built with React, Vite, Tailwind CSS, React Router, Motion, EmailJS and Lucide.

Routes: `/`, `/about`, `/services`, `/projects`, `/social-accounts`, `/faq`

## 1. Run on your computer

```bash
npm install
cp .env.example .env     # then fill in the values (see section 2)
npm run dev              # development at http://localhost:5173
npm run build            # production build into dist/
npm run preview          # test the production build locally
```

Requires **Node.js 22.12 or newer** (recommended: current Node 22 LTS) or Node 20.19+. Vite 8 does not run on older versions. `.nvmrc` pins major version 22 and Netlify uses Node 22 (`netlify.toml`).

## 2. EmailJS contact form

1. Sign in at https://dashboard.emailjs.com.
2. **Email Services** → *Add New Service* (for example Gmail) → connect your account. Copy the **Service ID**.
3. **Email Templates** → *Create New Template*. In the template editor:
   - **To Email:** your own address (azimakhond@gmail.com).
   - **Reply To:** `{{reply_to}}`
   - **Subject:** `{{subject}}`
   - **Content:**
     ```
     New message from your portfolio

     Name: {{from_name}}
     Email: {{from_email}}

     {{message}}
     ```
   Save, then copy the **Template ID**.
4. **Account → General** → copy your **Public Key**.
5. Put them in `.env` (never commit this file):
   ```
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxxxx
   VITE_SITE_URL=https://your-site.netlify.app
   ```
   `VITE_SITE_URL` is optional on Netlify: if it is empty, the build uses the site address Netlify provides automatically.
6. In EmailJS **Account → Security**, you can restrict the allowed domains to your Netlify address.

Important: every `VITE_` variable is included in the browser code. The EmailJS Public Key is designed to be public. Never put a private key here.
Until these three values are set, the form shows an honest "not connected" message instead of pretending to send.
Send a real test message after setup. That is the only way to confirm delivery.

## 3. Deploy to Netlify

1. Push this folder to a GitHub repository (`.env` is already ignored by `.gitignore`).
2. Netlify → *Add new site* → *Import an existing project* → choose the repository.
3. Build command `npm run build`, publish directory `dist` (already set in `netlify.toml`).
4. **Site configuration → Environment variables**: add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY` and `VITE_SITE_URL` (your final address, no trailing slash).
5. Deploy. On Netlify the build automatically uses your site's address, so `sitemap.xml` (the 6 pages), canonical links and Open Graph URLs are filled in from the first deploy. If you later connect a custom domain, set `VITE_SITE_URL` to it (no trailing slash) and redeploy.
6. Never commit `.env`. Only `.env.example` (empty values) belongs in GitHub.

Refreshing `/about`, `/projects` and the other routes works: the build writes a page for each route, and `public/_redirects` sends any other path to the app.

### About SEO
`scripts/postbuild.mjs` gives each route its own title, description, Open Graph and Twitter tags in the built HTML (English). The visible page content is still rendered in the browser by React, so this is route-level metadata, not full server-side rendering. Bangla text appears when a visitor switches or their browser prefers Bangla.

## 3a. Check after the first deploy
Open `https://YOUR-SITE/sitemap.xml`. It should list `/`, `/about`, `/services`, `/projects`, `/social-accounts`, `/faq`. Then send one real test message from the contact form to confirm EmailJS delivery.

## 4. Change your photo
Replace `public/images/profile-photo.jpg` with your new photo (keep the same file name, square image about 900x900 px works best). For social sharing previews, also replace `public/images/og-image.jpg`.

## 5. Add, edit or remove projects
Everything is in `src/data/portfolioData.js`, in the `projects` list (instructions and a template are in the comment above it).

1. Save the thumbnail in `public/images/projects/`, for example `cafe-logo.jpg`.
2. Add one block to `projects` with `category`, `subcategory`, `image`, `title`, `description`, `tools` and `link` (the Google Drive link).
3. Delete a block to remove a project. Fields you leave out are simply not shown in the popup.
4. `featured: true` shows the project on the Home page.

The filters, cards and popup update automatically. Filter buttons only appear for types that have projects.

## 6. Change personal info, links, services, FAQ, text
All in `src/data/portfolioData.js`: `person`, `bio`, `education`, `socialLinks`, `serviceCategories`, `tools`, `faqs` and all interface text under `ui.en` / `ui.bn`.

## 7. Enable the CV button
Put your PDF at `public/cv/Muntasir-Azim-CV.pdf` and set `cvUrl: '/cv/Muntasir-Azim-CV.pdf'` in `person`. The button appears on the Home hero only when `cvUrl` is not empty.

## Project structure
```
public/            images, favicon, robots.txt, sitemap.xml, _redirects
scripts/           postbuild.mjs (route metadata, sitemap)
src/data/          portfolioData.js (all content)
src/context/       ThemeContext, LanguageContext
src/components/    Navbar, Footer, ProjectCard, ProjectModal, ContactForm, ...
src/pages/         Home, About, Services, Projects, SocialAccounts, FAQ, NotFound
```
