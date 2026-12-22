import { useSyncExternalStore } from 'react';
import { Link } from './links';
import { Github, Instagram, Linkedin, Mail, MapPin } from 'lucide-react';
import { footerContent, footerNavLinks, siteMeta } from '../data/site';
import { useLanguage } from '../context/LanguageContext';
import { asset } from '../lib/assets';

const subscribeNever = () => () => {};

export function Footer() {
  const { t } = useLanguage();
  // The page is built once and read for months: start with the build year, then use the reader's.
  const year = useSyncExternalStore(subscribeNever, () => new Date().getFullYear(), () => __BUILD_YEAR__);

  const firstCol = footerNavLinks.slice(0, 5);
  const secondCol = footerNavLinks.slice(5);

  return (
    <footer className="border-t border-slate-200 bg-[#182649] text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link to="/" className="inline-flex items-center" aria-label="Pollux Space">
              <img
                src={asset('assets/logo-white.png')}
                alt="Pollux Space"
                width={465}
                height={84}
                loading="lazy"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {t(footerContent.tagline)}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={siteMeta.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-600 text-slate-200 transition-colors hover:border-[#BEE1ED] hover:text-white"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={siteMeta.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-600 text-slate-200 transition-colors hover:border-[#BEE1ED] hover:text-white"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={siteMeta.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-600 text-slate-200 transition-colors hover:border-[#BEE1ED] hover:text-white"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#BEE1ED]">
              {t(footerContent.columns.navigation)}
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {firstCol.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#BEE1ED]">
              {t(footerContent.columns.explore)}
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {secondCol.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#BEE1ED]">
              {t(footerContent.columns.contacts)}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#BEE1ED]" />
                <span>{t(siteMeta.location)}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#BEE1ED]" />
                <div className="flex flex-col gap-1">
                  <a href={`mailto:${siteMeta.emails.general}`} className="hover:text-white">
                    <span className="text-slate-400">{t(footerContent.generalEmailLabel)}: </span>
                    {siteMeta.emails.general}
                  </a>
                  <a href={`mailto:${siteMeta.emails.commercial}`} className="hover:text-white">
                    <span className="text-slate-400">{t(footerContent.commercialEmailLabel)}: </span>
                    {siteMeta.emails.commercial}
                  </a>
                  <a href={`mailto:${siteMeta.emails.recruitment}`} className="hover:text-white">
                    <span className="text-slate-400">{t(footerContent.recruitmentEmailLabel)}: </span>
                    {siteMeta.emails.recruitment}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-700 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteMeta.legalName}. {t(footerContent.rights)}
          </p>
          <p>Coimbra · Portugal</p>
        </div>
      </div>
    </footer>
  );
}
