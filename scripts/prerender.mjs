/**
 * Turns the built app into one HTML file per page, so search engines, link previews
 * and slow phones get the content without waiting for JavaScript. Also writes
 * 404.html and sitemap.xml. Runs after `vite build`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build, loadConfigFromFile } from 'vite';

const DIST = 'dist';
const SSR_DIR = 'node_modules/.tmp/ssr';

await build({
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: SSR_DIR, emptyOutDir: true, copyPublicDir: false },
});
const { SITE_URL, organizationJsonLd, render, routes, seoFor } = await import(
  pathToFileURL(path.resolve(SSR_DIR, 'entry-server.js')).href
);
const { base } = (await loadConfigFromFile({ command: 'build', mode: 'production' })).config;

const escape = (text) =>
  text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** The stylesheet goes inside each page: it is 6 KB zipped and saves a round trip before anything shows. */
const template = fs
  .readFileSync(path.join(DIST, 'index.html'), 'utf8')
  .replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/, (_, href) => {
    const css = fs.readFileSync(path.join(DIST, href.slice(base.length)), 'utf8');
    return `<style>${css}</style>`;
  });
if (template.includes('rel="stylesheet"')) throw new Error('The stylesheet was not inlined');

function page(route) {
  const { title, description, url } = seoFor(route ?? '/404', 'pt');
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
  ];
  if (url) {
    tags.push(
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="Pollux Space" />`,
      `<meta property="og:locale" content="pt_PT" />`,
      `<meta property="og:title" content="${escape(title)}" />`,
      `<meta property="og:description" content="${escape(description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${SITE_URL}/assets/og.jpg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="Equipa da Pollux Space a preparar o lançamento de um balão estratosférico" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
    );
  } else {
    tags.push('<meta name="robots" content="noindex" />');
  }
  if (route === '/') {
    tags.push(`<script type="application/ld+json">${JSON.stringify(organizationJsonLd()).replace(/</g, '\\u003c')}</script>`);
  }
  const html = template.replace(/<!--seo-start-->[\s\S]*<!--seo-end-->/, () => tags.join('\n    '));
  if (!route) return html;
  const address = route === '/' ? '/' : `${route}/`;
  return html.replace('<div id="root"></div>', () => `<div id="root" data-page="${address}">${render(route)}</div>`);
}

for (const route of routes) {
  const file = path.join(DIST, route, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(route));
}
fs.writeFileSync(path.join(DIST, '404.html'), page(null));

const urls = routes.map((route) => `  <url><loc>${seoFor(route, 'pt').url}</loc></url>`);
fs.writeFileSync(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
// Only read at the root of a domain, so it is left out when the site lives in a folder.
if (base === '/') {
  fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
}
fs.writeFileSync(path.join(DIST, '.nojekyll'), '');
console.log(`prerender: ${routes.length} pages, 404.html, sitemap.xml`);
