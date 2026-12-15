import { Link, Navigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Github,
  Handshake,
  ShieldCheck,
} from 'lucide-react';
import { projectsData } from '../data/projects';
import { useLanguage } from '../context/LanguageContext';
import { ScopeBadge, StatusBadge } from '../components/StatusBadge';
import { asset } from '../lib/assets';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t } = useLanguage();

  const project = projectsData.find((p) => p.id === slug);

  if (!project) {
    return <Navigate to="/projetos" replace />;
  }

  // Pick 3 related projects (same status/scope preferred, excluding current)
  const related = projectsData
    .filter((p) => p.id !== project.id)
    .sort((a, b) => {
      const aScore = (a.scope === project.scope ? 2 : 0) + (a.status === project.status ? 1 : 0);
      const bScore = (b.scope === project.scope ? 2 : 0) + (b.status === project.status ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, 3);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/projetos"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-[#182649]"
          >
            <ArrowLeft className="h-4 w-4" />
            {lang === 'pt' ? 'Voltar a todos os projetos' : 'Back to all projects'}
          </Link>

          <div className={`mt-8 ${project.image ? 'grid gap-10 lg:grid-cols-12 lg:items-center' : 'max-w-3xl'}`}>
            <div className={project.image ? 'lg:col-span-6' : ''}>
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge status={project.status} />
                <ScopeBadge scope={project.scope} />
                {project.standards && (
                  <span className="inline-flex items-center gap-1 rounded border border-[#C8E0EC] bg-[#EDF5FA] px-2 py-0.5 text-xs font-medium text-[#182649]">
                    <ShieldCheck className="h-3 w-3" />
                    {project.standards}
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#182649] sm:text-4xl">
                {project.name}
              </h1>
              {project.codeName && (
                <p className="mt-1 text-sm font-semibold text-[#265399]">{project.codeName}</p>
              )}
              <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
                {t(project.domain)}
              </p>

              <p className="mt-5 text-base leading-relaxed text-slate-600">
                {t(project.tagline)}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[#182649] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#265399]"
                  >
                    <Github className="h-4 w-4" />
                    {lang === 'pt' ? 'Repositório GitHub' : 'GitHub Repository'}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
                <Link
                  to="/contactos?tipo=comercial"
                  className="inline-flex items-center gap-2 rounded-md border border-[#182649] bg-white px-4 py-2.5 text-sm font-semibold text-[#182649] transition-colors hover:bg-[#EDF5FA]"
                >
                  {lang === 'pt' ? 'Falar sobre este projeto' : 'Ask about this project'}
                </Link>
              </div>
            </div>

            {project.image && (
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={asset(project.image)}
                      alt={project.imageAlt ? t(project.imageAlt) : project.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-14 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-8 lg:col-span-8">
            <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[#182649]">
                {lang === 'pt' ? 'Resumo & Objetivos' : 'Overview & Objectives'}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{t(project.summary)}</p>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-xl font-bold text-[#182649]">
                {lang === 'pt' ? 'Especificações & Marcos Técnicos' : 'Technical Specs & Highlights'}
              </h2>
              <ul className="mt-4 space-y-3">
                {t(project.technicalDetails).map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#265399]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-5 lg:col-span-4">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                {lang === 'pt' ? 'Ficha Técnica' : 'Project Metadata'}
              </h3>
              <dl className="mt-4 space-y-4 text-sm">
                <div className="flex items-start gap-2.5">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#265399]" />
                  <div>
                    <dt className="text-xs font-medium text-slate-500">
                      {lang === 'pt' ? 'Período' : 'Timeline'}
                    </dt>
                    <dd className="font-semibold text-[#182649]">{project.year}</dd>
                  </div>
                </div>

                {project.partner && (
                  <div className="flex items-start gap-2.5">
                    <Handshake className="mt-0.5 h-4 w-4 shrink-0 text-[#265399]" />
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        {lang === 'pt' ? 'Parceiro / Cliente' : 'Partner / Client'}
                      </dt>
                      <dd className="font-semibold text-[#182649]">{project.partner}</dd>
                    </div>
                  </div>
                )}

                {project.standards && (
                  <div className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#265399]" />
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        {lang === 'pt' ? 'Normas' : 'Standards'}
                      </dt>
                      <dd className="font-semibold text-[#182649]">{project.standards}</dd>
                    </div>
                  </div>
                )}
              </dl>

              {project.milestone && (
                <div className="mt-5 rounded-md border border-[#C8E0EC] bg-[#EDF5FA] p-3.5 text-xs leading-relaxed text-[#182649]">
                  <strong className="block font-semibold uppercase tracking-wide text-[#265399]">
                    {lang === 'pt' ? 'Marco Principal' : 'Key Milestone'}
                  </strong>
                  <span className="mt-1 block">{t(project.milestone)}</span>
                </div>
              )}
            </div>

            {project.stack && project.stack.length > 0 && (
              <div className="rounded-lg border border-slate-200 bg-white p-6">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                  {lang === 'pt' ? 'Tecnologias & Áreas' : 'Stack & Disciplines'}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-[#182649]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Related Projects */}
      <section className="bg-white py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-bold text-[#182649]">
              {lang === 'pt' ? 'Projetos relacionados' : 'Related projects'}
            </h2>
            <Link
              to="/projetos"
              className="text-sm font-semibold text-[#265399] hover:text-[#182649]"
            >
              {lang === 'pt' ? 'Ver todos →' : 'View all →'}
            </Link>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/projetos/${item.id}`}
                className={`group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-[#265399] ${
                  item.image ? '' : item.status === 'active' ? 'border-t-2 border-t-[#265399]' : 'border-t-2 border-t-[#182649]'
                }`}
              >
                {item.image && (
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                    <img
                      src={asset(item.image)}
                      alt={item.imageAlt ? t(item.imageAlt) : item.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <StatusBadge status={item.status} />
                    <span className="text-xs text-slate-500">{item.year}</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-[#182649] group-hover:text-[#265399]">
                    {item.name}
                  </h3>
                  <p className="mt-1 flex-1 text-xs leading-relaxed text-slate-600">
                    {t(item.tagline)}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#265399]">
                    {lang === 'pt' ? 'Abrir projeto' : 'Open project'}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
