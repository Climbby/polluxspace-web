import { ArrowUpRight, HeartHandshake, Newspaper } from 'lucide-react';
import { genspaceContent, pressData } from '../data/genspace';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/SectionHeader';
import { asset } from '../lib/assets';

export function SocialActionPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white py-14 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#265399]">
              {lang === 'pt' ? 'Ação Social & Imprensa' : 'Social Action & Press'}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#182649] sm:text-4xl">
              {t(genspaceContent.socialAction.title)}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              {lang === 'pt'
                ? 'Levamos a ciência e a engenharia espacial para fora da universidade através de oficinas solidárias, colaboração com instituições sociais e partilha aberta com a comunicação social.'
                : 'We bring science and space engineering beyond campus through charitable workshops, partnerships with social foundations, and open engagement with the press.'}
            </p>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={asset('assets/photos/genspace-outreach.png')}
                  alt={lang === 'pt' ? 'Oficinas de ação social Pollux Space' : 'Pollux Space outreach workshops'}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-500">
                {lang === 'pt'
                  ? 'Ações educativas e solidárias com jovens e comunidade'
                  : 'Educational & community outreach activities'}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Social Action Initiatives */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t(genspaceContent.socialAction.eyebrow)}
            title={lang === 'pt' ? 'Iniciativas com impacto' : 'Initiatives with impact'}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {genspaceContent.socialAction.initiatives.map((init) => (
              <article
                key={init.name}
                className="flex flex-col rounded-lg border border-slate-200 bg-white p-6 sm:p-8"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#C8E0EC] bg-[#EDF5FA] text-[#182649]">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-[#182649]">{init.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {t(init.description)}
                </p>
                <ul className="mt-5 divide-y divide-slate-200 rounded-md border border-slate-200 bg-[#F8FAFC]">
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

      {/* Press & Media */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[#265399]">
            <Newspaper className="h-4 w-4" />
            <span className="text-xs font-semibold uppercase tracking-widest">
              {lang === 'pt' ? 'Comunicação Social' : 'Media Coverage'}
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-[#182649] sm:text-3xl">
            {t(genspaceContent.pressTitle)}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {pressData.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-lg border border-slate-200 bg-[#F8FAFC] p-5 transition-colors hover:border-[#265399] hover:bg-white"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[#265399]">{item.outlet}</span>
                  <span className="text-slate-400">{item.year}</span>
                </div>
                <h3 className="mt-2 text-sm font-bold text-[#182649] group-hover:text-[#265399]">
                  {t(item.title)}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-slate-600">
                  {t(item.summary)}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 group-hover:text-[#265399]">
                  {lang === 'pt' ? 'Abrir ligação' : 'Open link'}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
