import { useEffect } from 'react';
import { Calendar, CheckCircle2, ExternalLink, Github, Layers, X } from 'lucide-react';
import type { ProjectItem } from '../data/types';
import { useLanguage } from '../context/LanguageContext';
import { ScopeBadge, StatusBadge } from './StatusBadge';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { lang, t } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-slate-200 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={project.status} />
              <ScopeBadge scope={project.scope} />
              {project.standards && (
                <span className="inline-flex items-center rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-600">
                  {project.standards}
                </span>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="mt-2.5 text-2xl font-bold text-[#182649]"
            >
              {project.name}
            </h3>
            <p className="mt-0.5 text-sm font-medium text-[#265399]">
              {t(project.domain)}
              {project.codeName ? ` · ${project.codeName}` : ''}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-200 p-1.5 text-slate-500 transition-colors hover:bg-slate-50 hover:text-[#182649]"
            aria-label={lang === 'pt' ? 'Fechar' : 'Close'}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 px-6 py-6">
          <div className="flex flex-wrap gap-4 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[#265399]" />
              {project.year}
            </span>
            {project.partner && (
              <span className="inline-flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-[#265399]" />
                {lang === 'pt' ? 'Parceiro / Cliente: ' : 'Partner / Client: '}
                <strong className="font-semibold text-[#182649]">{project.partner}</strong>
              </span>
            )}
          </div>

          <p className="text-sm leading-relaxed text-slate-700">{t(project.summary)}</p>

          {project.milestone && (
            <div className="rounded-md border border-[#C8E0EC] bg-[#EDF5FA] px-4 py-3 text-sm text-[#182649]">
              <span className="font-semibold">
                {lang === 'pt' ? 'Marco: ' : 'Milestone: '}
              </span>
              {t(project.milestone)}
            </div>
          )}

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              {lang === 'pt' ? 'Detalhes Técnicos' : 'Technical Highlights'}
            </h4>
            <ul className="mt-3 space-y-2.5">
              {t(project.technicalDetails).map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#265399]" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {project.stack && project.stack.length > 0 && (
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {lang === 'pt' ? 'Tecnologias & Áreas' : 'Stack & Domains'}
              </h4>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#182649] bg-[#182649] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#265399] hover:border-[#265399]"
            >
              <Github className="h-4 w-4" />
              {lang === 'pt' ? 'Ver repositório público' : 'View public repository'}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="text-xs text-slate-500">
              {lang === 'pt'
                ? 'Repositório interno / documentação privada.'
                : 'Internal repository / private documentation.'}
            </span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
          >
            {lang === 'pt' ? 'Fechar' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
