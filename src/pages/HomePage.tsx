import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Briefcase, ExternalLink, GraduationCap, Quote, Rocket } from 'lucide-react';
import { homeContent } from '../data/site';
import { projectsData } from '../data/projects';
import { partnersData, testimonialsData } from '../data/credibility';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/SectionHeader';
import { ScopeBadge, StatusBadge } from '../components/StatusBadge';
import { LocationMap } from '../components/LocationMap';
import { asset } from '../lib/assets';

export function HomePage() {
  const { lang, t } = useLanguage();

  const featured = projectsData.filter((p) => p.featured);
  const clientTestimonial = testimonialsData.find((item) => item.type === 'client');
  const alumniTestimonials = testimonialsData.filter((item) => item.type === 'alumni');
  const audienceIcons = [Briefcase, Rocket, GraduationCap];

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded border border-[#C8E0EC] bg-[#EDF5FA] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#182649]">
              <img src={asset('assets/pollux-favicon.png')} alt="" className="h-3.5 w-3.5 object-contain" />
              {t(homeContent.hero.eyebrow)}
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-[#182649] sm:text-5xl">
              {t(homeContent.hero.title)}
            </h1>
            <p className="mt-2 font-[var(--font-heading)] text-xl font-semibold text-[#265399] sm:text-2xl">
              {t(homeContent.hero.subtitle)}
            </p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
              {t(homeContent.hero.description)}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/projetos"
                className="inline-flex items-center gap-2 rounded-md bg-[#265399] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D427C]"
              >
                {t(homeContent.hero.primaryCta)}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/recrutamento"
                className="inline-flex items-center gap-2 rounded-md border border-[#182649] bg-white px-5 py-3 text-sm font-semibold text-[#182649] transition-colors hover:bg-[#EDF5FA]"
              >
                {t(homeContent.hero.secondaryCta)}
              </Link>
            </div>

            <div className="mt-5">
              <Link
                to="/servicos"
                className="inline-flex items-center text-sm font-medium text-slate-600 underline-offset-4 transition-colors hover:text-[#265399] hover:underline"
              >
                {t(homeContent.hero.partnerLink)}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={asset('assets/real/pollux-launch.jpg')}
                  alt={t(homeContent.hero.photoCaption)}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-500">
                <span className="font-medium text-[#182649]">{t(homeContent.hero.photoCaption)}</span>
                <Link to="/projetos/galapagos" className="font-semibold text-[#265399] hover:text-[#182649]">
                  GALAPAGOS →
                </Link>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Impact Strip */}
      <section className="border-b border-slate-200 bg-[#182649] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-slate-700/80 md:grid-cols-4">
          {homeContent.impactStats.map((stat) => (
            <div key={stat.value} className="px-4 py-6 text-center sm:px-6 md:py-7">
              <p className="font-[var(--font-heading)] text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-[#BEE1ED] sm:text-sm">
                {t(stat.label)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeader
              eyebrow={t(homeContent.featuredProjects.eyebrow)}
              title={t(homeContent.featuredProjects.title)}
              description={t(homeContent.featuredProjects.description)}
            />
            <Link
              to="/projetos"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#265399] hover:text-[#182649]"
            >
              {t(homeContent.featuredProjects.cta)}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featured.map((project) => (
              <Link
                key={project.id}
                to={`/projetos/${project.id}`}
                className={`group flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-[#265399] ${
                  project.image ? '' : project.status === 'active' ? 'border-t-2 border-t-[#265399]' : 'border-t-2 border-t-[#182649]'
                }`}
              >
                {project.image && (
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                    <img
                      src={asset(project.image)}
                      alt={project.imageAlt ? t(project.imageAlt) : project.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={project.status} />
                      <ScopeBadge scope={project.scope} />
                    </div>
                    <span className="text-xs font-medium text-slate-500">{project.year}</span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#182649] group-hover:text-[#265399]">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#265399]">
                    {t(project.domain)}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {t(project.tagline)}
                  </p>
                  {!project.image && project.stack && project.stack.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 4).map((tech) => (
                        <li
                          key={tech}
                          className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-sm font-medium text-[#182649]">
                    <span>{lang === 'pt' ? 'Abrir página do projeto' : 'Open project page'}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#265399]" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Audience Strip */}
      <section className="border-b border-slate-200 bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t(homeContent.audiences.eyebrow)}
            title={t(homeContent.audiences.title)}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {homeContent.audiences.cards.map((card, idx) => {
              const Icon = audienceIcons[idx];
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="group flex flex-col rounded-lg border border-slate-200 bg-white p-6 transition-colors hover:border-[#265399] hover:bg-[#F8FAFC]"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#C8E0EC] bg-[#EDF5FA] text-[#182649]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#182649]">{t(card.title)}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {t(card.description)}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#265399] group-hover:text-[#182649]">
                    {t(card.cta)}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t(homeContent.values.eyebrow)}
            title={t(homeContent.values.title)}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homeContent.values.items.map((value, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-200 bg-white p-6"
              >
                <span className="font-[var(--font-heading)] text-xs font-bold text-[#265399]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#182649]">{t(value.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {t(value.description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credibility */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t(homeContent.credibility.eyebrow)}
            title={t(homeContent.credibility.title)}
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {clientTestimonial && (
              <article className="flex flex-col rounded-lg border border-[#C8E0EC] bg-[#EDF5FA] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#265399]">
                    {t(homeContent.credibility.clientLabel)}
                  </span>
                  <Quote className="h-5 w-5 text-[#265399]" />
                </div>
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-[#182649]">
                  “{t(clientTestimonial.quote)}”
                </blockquote>
                <div className="mt-6 border-t border-[#C8E0EC] pt-4">
                  <p className="font-[var(--font-heading)] text-sm font-bold text-[#182649]">
                    {clientTestimonial.author}
                  </p>
                  <p className="text-xs text-slate-600">{t(clientTestimonial.role)}</p>
                </div>
              </article>
            )}

            {alumniTestimonials.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-lg border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                    {t(homeContent.credibility.alumniLabel)}
                  </span>
                  <Quote className="h-5 w-5 text-slate-400" />
                </div>
                <blockquote className="mt-4 flex-1 text-base leading-relaxed text-slate-700">
                  “{t(item.quote)}”
                </blockquote>
                <div className="mt-6 border-t border-slate-200 pt-4">
                  <p className="font-[var(--font-heading)] text-sm font-bold text-[#182649]">
                    {item.author}
                  </p>
                  <p className="text-xs text-slate-600">{t(item.role)}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 border-t border-slate-200 pt-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              {t(homeContent.credibility.partnersLabel)}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {partnersData.map((partner) => (
                <a
                  key={partner.id}
                  href={partner.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-5 text-center transition-colors hover:border-[#265399] hover:bg-[#F8FAFC]"
                >
                  <ExternalLink
                    className="absolute right-2.5 top-2.5 h-3.5 w-3.5 text-slate-300 transition-colors group-hover:text-[#265399]"
                    aria-hidden="true"
                  />
                  {partner.logo ? (
                    <img
                      src={asset(partner.logo)}
                      alt={partner.name}
                      className="h-12 w-auto object-contain"
                    />
                  ) : (
                    <span className="font-[var(--font-heading)] text-base font-bold text-[#182649] group-hover:text-[#265399]">
                      {partner.name}
                    </span>
                  )}
                  <span className="mt-2 text-xs text-slate-500">{t(partner.role)}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Where to find us */}
      <LocationMap compact />
    </div>
  );
}
