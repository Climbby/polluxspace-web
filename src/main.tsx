import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import { App } from './App';
import { withSlash } from './lib/routes';

const root = document.getElementById('root')!;
const base = import.meta.env.BASE_URL;

const app = (
  <StrictMode>
    <BrowserRouter basename={base}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Built pages arrive with their content. 404.html and the dev server start empty.
if (root.dataset.page === withSlash(`/${window.location.pathname.slice(base.length)}`)) {
  hydrateRoot(root, app);
} else {
  root.textContent = '';
  createRoot(root).render(app);
}
