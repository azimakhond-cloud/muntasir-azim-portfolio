import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  // Address priority: VITE_SITE_URL you set, then Netlify's own URL variable (set automatically on Netlify builds).
  const siteUrl = (env.VITE_SITE_URL || process.env.VITE_SITE_URL || process.env.URL || '').trim().replace(/\/$/, '')
  return {
    plugins: [react(), tailwindcss()],
    define: { 'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl) },
  }
})
