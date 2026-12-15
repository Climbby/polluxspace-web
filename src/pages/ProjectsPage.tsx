import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github } from 'lucide-react';
import { projectsData } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';
import { ScopeBadge, StatusBadge } from '../components/StatusBadge';
import { asset } from '../lib/assets';

type FilterKey = 'all' | 'active' | 'finished' | 'internal' | 'external';

export function ProjectsPage() {
  const { lang, t } = useLanguage();
  const [filter, setFilter] = useState<FilterKey>('all');

  const filters: { key: FilterKey; label: string }[] = [
    { key: 'all', label: lang === 'pt' ? 'Todos' : 'All' },
    { key: 'active', label: lang === 'pt' ? 'Atuais' : 'Active' },
    { key: 'finished', label: lang === 'pt' ? 'Terminados' : 'Completed' },
    { key: 'internal', label: lang === 'pt' ? 'Internos' : 'Internal' },
    { key: 'external', label: lang === 'pt' ? 'Externos' : 'External' },
  ];

  const filtered = useMemo(() => {
    return projectsData.filter((p) => {
      if (filter === 'all') return true;
      if (filter === 'active') return p.status === 'active' || p.status === 'paused';
      if (filter === 'finished') return p.status === 'finished';
      if (filter === 'internal') return p.scope === 'internal';
      return p.scope === 'external';
    });
  }, [filter]);

  const counts = {
    all: projectsData.length,
    active: projectsData.filter((p) => p.status === 'active' || p.status === 'paused').length,
    finished: projectsData.filter((p) => p.status === 'finished').length,
    internal: projectsData.filter((p) => p.scope === 'internal').length,
    external: projectsData.filter((p) => p.scope === 'external').length,
  };

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#265399]">
            {lang === 'pt' ? 'Portefólio Técnico' : 'Technical Portfolio'}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#182649] sm:text-4xl">
            {lang === 'pt' ? 'Projetos' : 'Projects'}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            {lang === 'pt'
              ? 'Balões estratosféricos, robótica, comunicações LoRa e missões com laboratórios e indústria. Clica em qualquer projeto para abrir a página técnica completa.'
              : 'Stratospheric balloons, robotics, LoRa communications, and missions with research labs and industry. Click any project to open its full technical page.'}
          </p>

          {/* Filters */}
          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Project filters">
            {filters.map((item) => {
              const isActive = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(item.key)}
                  className={`inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-[#182649] bg-[#182649] text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-[#265399] hover:text-[#182649]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-xs ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {counts[item.key]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Visual Card Grid */}
      <section className="bg-[#F8FAFC] py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <Link
                key={project.id}
                to={`/projetos/${project.id}`}
                className={`group flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-[#265399] ${
                  project.image ? '' : project.status === 'active' ? 'border-t-2 border-t-[#265399]' : 'border-t-2 border-t-[#182649]'
                }`}
              >
                {project.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                    <img
                      src={asset(project.image)}
                      alt={project.imageAlt ? t(project.imageAlt) : project.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <StatusBadge status={project.status} />
                      <ScopeBadge scope={project.scope} />
                    </div>
                    <span className="text-xs font-medium text-slate-500">{project.year}</span>
                  </div>

                  <h2 className="mt-4 text-lg font-bold text-[#182649] group-hover:text-[#265399]">
                    {project.name}
                  </h2>
                  <p className="mt-0.5 text-xs font-semibold text-[#265399]">
                    {t(project.domain)}
                  </p>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                    {t(project.tagline)}
                  </p>

                  {!project.image && project.stack && project.stack.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 3).map((tech) => (
                        <li
                          key={tech}
                          className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-medium text-slate-600"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#182649]">
                      {project.githubUrl && <Github className="h-3.5 w-3.5 text-slate-500" />}
                      {lang === 'pt' ? 'Ver projeto' : 'View project'}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#265399]" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
