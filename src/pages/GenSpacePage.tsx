import { ArrowUpRight, Calendar, FileText, HeartHandshake, Award, Newspaper } from 'lucide-react';
import { genspaceContent, newslettersData, pressData } from '../data/genspace';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/SectionHeader';

export function GenSpacePage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#265399]">
            {t(genspaceContent.eyebrow)}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#182649] sm:text-4xl">
            {t(genspaceContent.title)}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
            {t(genspaceContent.intro)}
          </p>
        </div>
      </section>

      {/* Editions */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {genspaceContent.editions.map((ed) => (
              <article
                key={ed.id}
                className="flex flex-col rounded-lg border border-slate-200 bg-white p-6 sm:p-8"
              >
                <span className="inline-flex w-fit items-center rounded border border-[#C8E0EC] bg-[#EDF5FA] px-2.5 py-0.5 text-xs font-semibold text-[#182649]">
                  {t(ed.badge)}
                </span>
                <h2 className="mt-4 text-2xl font-bold text-[#182649]">{ed.title}</h2>
                <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-[#265399]">
                  <Calendar className="h-4 w-4" />
                  {t(ed.dates)}
                </p>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                  {t(ed.highlights).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#265399]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Ambassador Program */}
          <div className="mt-8 rounded-lg border border-slate-200 bg-[#182649] p-6 text-white sm:p-8">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#BEE1ED]">
                  <Award className="h-4 w-4" />
                  GenSpace
                </span>
                <h3 className="mt-2 text-2xl font-bold">{t(genspaceContent.ambassador.title)}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {t(genspaceContent.ambassador.description)}
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
                {genspaceContent.ambassador.rewards.map((reward) => (
                  <div
                    key={reward.count}
                    className="flex items-center gap-3 rounded-md border border-slate-700 bg-[#101A33] px-4 py-3"
                  >
                    <span className="font-[var(--font-heading)] text-lg font-extrabold text-[#BEE1ED]">
                      {reward.count}
                    </span>
                    <span className="text-xs text-slate-200">{t(reward.label)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Action */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t(genspaceContent.socialAction.eyebrow)}
            title={t(genspaceContent.socialAction.title)}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {genspaceContent.socialAction.initiatives.map((init) => (
              <article
                key={init.name}
                className="flex flex-col rounded-lg border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#C8E0EC] bg-[#EDF5FA] text-[#182649]">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-[#182649]">{init.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {t(init.description)}
                </p>
                <ul className="mt-5 divide-y divide-slate-200 rounded-md border border-slate-200 bg-white">
                  {init.events.map((ev) => (
                    <li
                      key={ev.date + ev.label.pt}
                      className="flex items-center justify-between gap-4 px-4 py-3 text-sm"
                    >
                      <span className="font-medium text-[#182649]">{t(ev.label)}</span>
                      <span className="shrink-0 text-xs font-medium text-slate-500">{ev.date}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletters & Press */}
      <section className="bg-[#F8FAFC] py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2 text-[#265399]">
              <FileText className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-widest">
                {lang === 'pt' ? 'Arquivo PDF' : 'PDF Archive'}
              </span>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-[#182649]">
              {t(genspaceContent.newslettersTitle)}
            </h2>
            <div className="mt-5 space-y-3">
              {newslettersData.map((nl) => (
                <a
                  key={nl.id}
                  href={nl.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-[#265399]"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#182649] group-hover:text-[#265399]">
                      {t(nl.label)}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{nl.period}</p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#265399]" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 text-[#265399]">
              <Newspaper className="h-4 w-4" />
              <span className="text-xs font-semibold uppercase tracking-widest">
                {lang === 'pt' ? 'Comunicação Social' : 'Media Coverage'}
              </span>
            </div>
            <h2 className="mt-2 text-2xl font-bold text-[#182649]">
              {t(genspaceContent.pressTitle)}
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {pressData.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-[#265399]"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#265399]">{item.outlet}</span>
                    <span className="text-slate-400">{item.year}</span>
                  </div>
                  <h3 className="mt-1.5 text-sm font-bold text-[#182649] group-hover:text-[#265399]">
                    {t(item.title)}
                  </h3>
                  <p className="mt-1 flex-1 text-xs leading-relaxed text-slate-600">
                    {t(item.summary)}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 group-hover:text-[#265399]">
                    {lang === 'pt' ? 'Abrir ligação' : 'Open link'}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
