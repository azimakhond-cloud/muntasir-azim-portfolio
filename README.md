# Muntasir Azim Portfolio — deployment repository

The complete React + Vite project is stored in `muntasir-azim-portfolio-final (1).zip`.

## Deploy with Netlify

The root `netlify.toml` is configured to:
1. Extract the project ZIP into the build workspace.
2. Install dependencies with the included package lock (`npm ci`).
3. Build the Vite site (`npm run build`).
4. Publish `muntasir-azim-portfolio/dist`.

Build configuration:
- Node.js: 22.24.0
- Publish directory: `muntasir-azim-portfolio/dist`

Connect this GitHub repository in Netlify and keep the build command and publish directory from `netlify.toml`. Do not deploy the ZIP itself as a static site.

## Important setup after first deploy

Set these Netlify environment variables when ready:
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`
- `VITE_SITE_URL` (the primary Netlify URL, without a trailing slash)

The EmailJS values are intentionally blank in the project. Never commit a private key or `.env` file.

The portfolio's project gallery remains empty until verified project images and details are supplied. See `PROJECT_ASSETS_NEEDED.md` inside the ZIP.
