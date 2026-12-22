import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Link, NavLink } from './links';
import { ChevronDown, Menu, X } from 'lucide-react';
import { navStructure } from '../data/site';
import { useLanguage } from '../context/LanguageContext';
import { asset } from '../lib/assets';

export function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpenDropdown(null);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const isGroupActive = (children?: { path: string }[]) =>
    Boolean(children?.some((c) => pathname === c.path || pathname.startsWith(`${c.path}/`)));

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div
        ref={navRef}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          className="flex shrink-0 items-center"
          aria-label="Pollux Space"
        >
          <img
            src={asset('assets/logo.png')}
            alt="Pollux Space"
            width={465}
            height={84}
            className="h-6 w-auto object-contain sm:h-7"
          />
        </Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label={lang === 'pt' ? 'Principal' : 'Primary'}>
          {navStructure.map((item) => {
            if (item.children) {
              const active = isGroupActive(item.children);
              const isOpen = openDropdown === item.id;
              return (
                <div
                  key={item.id}
                  className="relative"
                  // Mouse only: a tap would open it here and close it again in onClick.
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setOpenDropdown(item.id)}
                  onPointerLeave={(e) => e.pointerType === 'mouse' && setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      // Hovering already opened it, so a mouse click must not close it.
                      const mouse = (e.nativeEvent as PointerEvent).pointerType === 'mouse';
                      setOpenDropdown(isOpen && !mouse ? null : item.id);
                    }}
                    aria-expanded={isOpen}
                    className={`inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      active || isOpen
                        ? 'bg-[#EDF5FA] text-[#182649]'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-[#182649]'
                    }`}
                  >
                    {t(item.label)}
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full w-56 pt-1">
                      <div className="rounded-lg border border-slate-200 bg-white p-1.5 shadow-sm">
                        {item.children.map((child) => (
                          <NavLink
                            key={child.path}
                            to={child.path}
                            className={({ isActive }) =>
                              `block rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                                isActive
                                  ? 'bg-[#EDF5FA] text-[#182649]'
                                  : 'text-slate-600 hover:bg-slate-50 hover:text-[#182649]'
                              }`
                            }
                          >
                            {t(child.label)}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <NavLink
                key={item.id}
                to={item.path!}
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
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div
            className="flex items-center rounded-md border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold"
            role="group"
            aria-label={lang === 'pt' ? 'Idioma' : 'Language'}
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
            aria-label={
              lang === 'pt'
                ? menuOpen ? 'Fechar menu' : 'Abrir menu'
                : menuOpen ? 'Close menu' : 'Open menu'
            }
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-200 bg-white lg:hidden">
          <nav
            className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6"
            aria-label="Mobile"
          >
            {navStructure.map((item) => {
              if (item.children) {
                return (
                  <div key={item.id} className="py-1">
                    <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {t(item.label)}
                    </p>
                    <div className="flex flex-col gap-0.5">
                      {item.children.map((child) => (
                        <NavLink
                          key={child.path}
                          to={child.path}
                          className={({ isActive }) =>
                            `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                              isActive
                                ? 'bg-[#EDF5FA] text-[#182649]'
                                : 'text-slate-700 hover:bg-slate-50 hover:text-[#182649]'
                            }`
                          }
                        >
                          {t(child.label)}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.id}
                  to={item.path!}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EDF5FA] text-[#182649]'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#182649]'
                    }`
                  }
                >
                  {t(item.label)}
                </NavLink>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
