import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Where the site is served from: GitHub Pages uses /polluxspace-web/, Vercel and an own domain use /.
const base = process.env.BASE_PATH ?? (process.env.VERCEL ? '/' : '/polluxspace-web/');
// The public address, used for search engines and link previews.
const siteUrl = (process.env.SITE_URL ?? 'https://climbby.github.io/polluxspace-web').replace(/\/+$/, '');

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  define: {
    __SITE_URL__: JSON.stringify(siteUrl),
    __BUILD_YEAR__: new Date().getFullYear(),
  },
});
