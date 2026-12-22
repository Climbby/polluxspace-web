import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { App } from './App';
import { withSlash } from './lib/routes';

export { SITE_URL, organizationJsonLd, routes, seoFor } from './lib/seo';

/** The HTML of one page, in Portuguese. Used by scripts/prerender.mjs. */
export function render(path: string): string {
  const base = import.meta.env.BASE_URL;
  return renderToString(
    <StrictMode>
      <StaticRouter basename={base} location={base + withSlash(path).slice(1)}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
