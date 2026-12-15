/**
 * Resolve a public asset or document path relative to Vite's BASE_URL so links
 * work identically on `/`, `/polluxspace-web/` (GitHub Pages), and Vercel.
 */
export function asset(path: string): string {
  const clean = path.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}
