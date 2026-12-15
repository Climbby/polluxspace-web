import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navItems } from '../data/site';
import { useLanguage } from '../context/LanguageContext';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-2.5 focus:outline-none"
          aria-label="Pollux Space"
        >
          <img
            src="/assets/pollux-logo.png"
            alt="Pollux Space"
            className="h-9 w-auto object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EDF5FA] text-[#182649]'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-[#182649]'
                }`
              }
            >
              {t(item.label)}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div
            className="flex items-center rounded-md border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang('pt')}
              className={`rounded px-2.5 py-1 transition-colors ${
                lang === 'pt'
                  ? 'bg-[#182649] text-white'
                  : 'text-slate-600 hover:text-[#182649]'
              }`}
              aria-pressed={lang === 'pt'}
            >
              PT
            </button>
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`rounded px-2.5 py-1 transition-colors ${
                lang === 'en'
                  ? 'bg-[#182649] text-white'
                  : 'text-slate-600 hover:text-[#182649]'
              }`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md border border-slate-200 p-2 text-[#182649] hover:bg-slate-50 lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6" aria-label="Mobile">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EDF5FA] text-[#182649]'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#182649]'
                  }`
                }
              >
                {t(item.label)}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
