import { ArrowUpRight, Github } from 'lucide-react';
import type { ProjectItem } from '../data/types';
import { useLanguage } from '../context/LanguageContext';
import { Link } from './links';
import { Photo } from './Photo';
import { ScopeBadge, StatusBadge } from './StatusBadge';

interface ProjectCardProps {
  project: ProjectItem;
  /** Heading level that fits the page around the card. */
  as?: 'h2' | 'h3';
  className?: string;
}

/**
 * A project in a grid. With a photo it lies on its side, photo on the left, so give it
 * a wider cell: that way it is as tall as the text-only cards next to it.
 */
export function ProjectCard({ project, as: Heading = 'h2', className = '' }: ProjectCardProps) {
  const { lang, t } = useLanguage();
  const edge = project.image
    ? 'md:grid md:grid-cols-2'
    : `border-t-2 ${project.status === 'active' ? 'border-t-[#265399]' : 'border-t-[#182649]'}`;

  return (
    <Link
      to={`/projetos/${project.id}`}
      className={`group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-[#265399] ${edge} ${className}`}
    >
      {project.image && (
        <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-200 bg-slate-100 md:aspect-auto md:border-b-0 md:border-r">
          <Photo
            src={project.image}
            alt={project.imageAlt ? t(project.imageAlt) : project.name}
            sizes="(min-width: 1152px) 380px, (min-width: 768px) 46vw, 92vw"
            className={`absolute inset-0 h-full w-full ${
              project.imageFit === 'contain' ? 'bg-white object-contain' : 'object-cover'
            }`}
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
        <Heading className="mt-4 text-lg font-bold text-[#182649] group-hover:text-[#265399]">
          {project.name}
        </Heading>
        <p className="mt-0.5 text-xs font-semibold text-[#265399]">{t(project.domain)}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{t(project.tagline)}</p>
        {project.stack && project.stack.length > 0 && (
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
  );
}
