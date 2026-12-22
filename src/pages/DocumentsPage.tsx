import { ArrowUpRight, FileText, Newspaper } from 'lucide-react';
import { aboutContent, documentsData } from '../data/about';
import { newslettersData } from '../data/genspace';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/SectionHeader';
import { asset } from '../lib/assets';

export function DocumentsPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#265399]">
            {lang === 'pt' ? 'Transparência Institucional' : 'Institutional Transparency'}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#182649] sm:text-4xl">
            {t(aboutContent.documentsTitle)}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            {t(aboutContent.documentsSubtitle)}
          </p>
        </div>
      </section>

      {/* Governance PDFs */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'pt' ? 'Governança & Qualidade' : 'Governance & Quality'}
            title={lang === 'pt' ? 'Documentos Oficiais' : 'Official Documents'}
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {documentsData.map((doc) => (
              <a
                key={doc.id}
                href={asset(doc.href)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-[#265399]"
              >
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#C8E0EC] bg-[#EDF5FA] text-[#182649]">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wide text-[#265399]">
                        {t(doc.category)}
                      </span>
                      <span className="text-xs text-slate-500">· {doc.updated}</span>
                    </div>
                    <h3 className="mt-1 text-base font-bold text-[#182649] group-hover:text-[#265399]">
                      {t(doc.title)}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{t(doc.description)}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#265399]" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletters PDFs */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'pt' ? 'Arquivo PDF' : 'PDF Archive'}
            title={lang === 'pt' ? 'Newsletters Semestrais' : 'Semester Newsletters'}
            description={
              lang === 'pt'
                ? 'Resumo periódico dos lançamentos, eventos e conquistas da equipa Pollux Space.'
                : 'Periodic summaries of launches, events, and achievements from the Pollux Space team.'
            }
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {newslettersData.map((nl) => (
              <a
                key={nl.id}
                href={asset(nl.href)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-[#F8FAFC] p-5 transition-colors hover:border-[#265399] hover:bg-white"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#C8E0EC] bg-[#EDF5FA] text-[#182649]">
                    <Newspaper className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#182649] group-hover:text-[#265399]">
                      {t(nl.label)}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">{nl.period} · PDF</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#265399]" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
