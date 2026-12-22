import {
  Link as RouterLink,
  NavLink as RouterNavLink,
  type LinkProps,
  type NavLinkProps,
} from 'react-router-dom';
import { withSlash } from '../lib/routes';

/**
 * Pages are folders on the server (`/projetos/`), so links carry the final slash.
 * That saves a redirect and matches the address search engines are given.
 */
export function Link({ to, ...props }: LinkProps & { to: string }) {
  return <RouterLink to={withSlash(to)} {...props} />;
}

export function NavLink({ to, ...props }: NavLinkProps & { to: string }) {
  return <RouterNavLink to={withSlash(to)} {...props} />;
}
