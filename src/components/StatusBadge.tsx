import type { ProjectScope, ProjectStatus } from '../data/types';
import { useLanguage } from '../context/LanguageContext';

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const { lang } = useLanguage();

  const config: Record<ProjectStatus, { label: string; className: string }> = {
    active: {
      label: lang === 'pt' ? 'Ativo' : 'Active',
      className: 'border-[#C8E0EC] bg-[#EDF5FA] text-[#182649]',
    },
    finished: {
      label: lang === 'pt' ? 'Concluído' : 'Completed',
      className: 'border-slate-200 bg-slate-100 text-slate-700',
    },
    paused: {
      label: lang === 'pt' ? 'Em pausa' : 'Paused',
      className: 'border-amber-200 bg-amber-50 text-amber-800',
    },
  };

  const item = config[status];
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 text-xs font-medium ${item.className}`}
    >
      {item.label}
    </span>
  );
}

export function ScopeBadge({ scope }: { scope: ProjectScope }) {
  const { lang } = useLanguage();

  return (
    <span className="inline-flex items-center rounded border border-slate-200 bg-white px-2 py-0.5 text-xs font-medium text-slate-600">
      {scope === 'external'
        ? lang === 'pt'
          ? 'Externo'
          : 'External'
        : lang === 'pt'
          ? 'Interno'
          : 'Internal'}
    </span>
  );
}
