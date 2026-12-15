import { FileText, ArrowUpRight, Target, ShieldCheck } from 'lucide-react';
import { aboutContent, departmentsData, documentsData, timelineData } from '../data/about';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/SectionHeader';

export function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-white py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#265399]">
            {t(aboutContent.eyebrow)}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#182649] sm:text-4xl">
            {t(aboutContent.title)}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            {t(aboutContent.intro)}
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-14">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#C8E0EC] bg-[#EDF5FA] text-[#182649]">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-[#182649]">
              {t(aboutContent.mission.title)}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              {t(aboutContent.mission.text)}
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#C8E0EC] bg-[#EDF5FA] text-[#182649]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h2 className="mt-4 text-xl font-bold text-[#182649]">
              {t(aboutContent.vision.title)}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
              {t(aboutContent.vision.text)}
            </p>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'pt' ? 'Percurso' : 'Timeline'}
            title={lang === 'pt' ? 'Marcos desde 2021' : 'Milestones since 2021'}
          />
          <ol className="mt-10 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
            {timelineData.map((item) => (
              <li
                key={item.year}
                className="grid gap-3 p-6 sm:grid-cols-12 sm:items-start sm:gap-6"
              >
                <div className="sm:col-span-3">
                  <span className="inline-block rounded border border-[#C8E0EC] bg-[#EDF5FA] px-2.5 py-1 font-[var(--font-heading)] text-sm font-bold text-[#182649]">
                    {item.year}
                  </span>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="text-lg font-bold text-[#182649]">{t(item.title)}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {t(item.description)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Departments */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'pt' ? 'Organização' : 'Organization'}
            title={t(aboutContent.departmentsTitle)}
            description={t(aboutContent.departmentsSubtitle)}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {departmentsData.map((dept) => (
              <div
                key={dept.id}
                className="flex flex-col rounded-lg border border-slate-200 bg-white p-6"
              >
                <span className="inline-flex w-fit items-center rounded border border-[#C8E0EC] bg-[#EDF5FA] px-2 py-0.5 font-[var(--font-heading)] text-xs font-bold text-[#182649]">
                  {dept.short}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#182649]">{t(dept.name)}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {t(dept.description)}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                  {t(dept.focus).map((tag) => (
                    <li
                      key={tag}
                      className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-600"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents & Statutes */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'pt' ? 'Transparência' : 'Transparency'}
            title={t(aboutContent.documentsTitle)}
            description={t(aboutContent.documentsSubtitle)}
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {documentsData.map((doc) => (
              <a
                key={doc.id}
                href={doc.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start justify-between gap-4 rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-[#265399] hover:bg-[#F8FAFC]"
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
                      <span className="text-xs text-slate-400">· {doc.updated}</span>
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
    </div>
  );
}
