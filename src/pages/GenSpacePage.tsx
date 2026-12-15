import { Link } from 'react-router-dom';
import { ArrowRight, Award, Calendar } from 'lucide-react';
import { genspaceContent } from '../data/genspace';
import { useLanguage } from '../context/LanguageContext';
import { asset } from '../lib/assets';

export function GenSpacePage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white py-14 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#265399]">
              {t(genspaceContent.eyebrow)}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#182649] sm:text-4xl">
              {t(genspaceContent.title)}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              {t(genspaceContent.intro)}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/acao-social"
                className="inline-flex items-center gap-2 rounded-md border border-[#182649] bg-white px-4 py-2.5 text-sm font-semibold text-[#182649] transition-colors hover:bg-[#EDF5FA]"
              >
                {lang === 'pt' ? 'Ação Social & Imprensa' : 'Social Action & Press'}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={asset('assets/photos/genspace-outreach.png')}
                  alt={lang === 'pt' ? 'Comunidade GenSpace e workshops' : 'GenSpace community and workshops'}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-500">
                {lang === 'pt'
                  ? 'Workshops, palestras e desafios de tecnologias espaciais em Coimbra'
                  : 'Workshops, keynotes & space-technology challenges in Coimbra'}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Editions */}
      <section className="bg-[#F8FAFC] py-16">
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
    </div>
  );
}
