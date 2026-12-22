import { useMemo, useState } from 'react';
import { projectsData } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';
import { ProjectCard } from '../components/ProjectCard';

type FilterKey = 'all' | 'active' | 'finished' | 'internal' | 'external';

export function ProjectsPage() {
  const { lang } = useLanguage();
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
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label={lang === 'pt' ? 'Filtrar projetos' : 'Filter projects'}>
            {filters.map((item) => {
              const isActive = filter === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={isActive}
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
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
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
          {/* Dense: text cards fill the gap a wide photo card would leave. */}
          <div className="grid grid-flow-row-dense gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                className={project.image ? 'md:col-span-2' : ''}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
