# Pollux Space — Website

Static React + TypeScript + Tailwind CSS website for **Associação Pollux – Tecnologias Espaciais** (University of Coimbra). Built to replace the legacy WordPress site with zero backend dependencies, full PT/EN parity, and easy content editing.

## Quick Start

```bash
npm install
npm run dev
```

Build and type-check for production:

```bash
npm run typecheck
npm run build
```

## Updating Content (COM-MKT)

All copy, projects, services, GenSpace editions, testimonials, partners, press items, newsletters, and contacts live in typed files under `src/data/` — no layout editing required:

- `src/data/site.ts` — navigation, hero, impact strip, values, contacts, social links, footer
- `src/data/projects.ts` — all current, paused, and finished projects (internal & external)
- `src/data/services.ts` — B2B services and engagement workflow
- `src/data/about.ts` — timeline (2021–2026), mission/vision, departments, governance documents
- `src/data/genspace.ts` — GenSpace editions, ambassador program, social action, press, newsletters
- `src/data/recruitment.ts` — recruitment intro, trainings, FAQ
- `src/data/credibility.ts` — client & alumni testimonials, partners list

PDF documents live in `public/docs/` and site images in `public/assets/`; full-size originals of the logo are in `docs/brand/`.

**Photos:** drop a `.jpg` or `.png` in `public/assets/real/` and use its path in the data files. The build makes the small WebP copies by itself (`scripts/images.mjs`). For charts and maps add `imageFit: 'contain'` so labels are not cut.

## Deployment

`npm run build` writes one HTML file per page to `dist/`, already filled in with its text, title, description and link preview, plus `404.html` and `sitemap.xml` (`scripts/prerender.mjs`). Titles and descriptions live in `src/lib/seo.ts`; new projects get their page and sitemap line by themselves.

### GitHub Pages (current)
The default build is for `https://climbby.github.io/polluxspace-web/`. Publish the contents of `dist/` to the `gh-pages` branch. Old `/#/projetos` style links are sent to the new addresses.

### Own domain (e.g. `polluxspace.pt`)
Build with the folder and address of the new domain, so links and search tags point there:

```bash
BASE_PATH=/ SITE_URL=https://polluxspace.pt npm run build
```

### Vercel
Vercel builds use `/` as the folder by themselves. Set `SITE_URL` to the address people should find on Google.
