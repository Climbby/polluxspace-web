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

PDF documents and genuine recovered brand assets live in `public/docs/` and `public/assets/`.

## Deployment

### Vercel (recommended)
Import this repository in Vercel with default Vite settings (`npm run build`, output `dist`). `vercel.json` handles SPA route rewrites for `/sobre`, `/projetos`, `/servicos`, `/genspace`, `/recrutamento`, and `/contactos`.

### GitHub Pages
For a custom domain (e.g. `polluxspace.pt`), keep `base: '/'` in `vite.config.ts` and add a `404.html` copy of `index.html` in `dist/` if hosting without Vercel. If deploying under a subpath (`/<repo>/`), set `base: '/<repo>/'` in `vite.config.ts`.
