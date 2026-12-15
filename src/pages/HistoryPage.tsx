import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Target } from 'lucide-react';
import { aboutContent, timelineData } from '../data/about';
import { homeContent } from '../data/site';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/SectionHeader';
import { asset } from '../lib/assets';

export function HistoryPage() {
  const { lang, t } = useLanguage();

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white py-14 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#265399]">
              {t(aboutContent.eyebrow)}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#182649] sm:text-4xl">
              {t(aboutContent.title)}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              {t(aboutContent.intro)}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/equipa"
                className="inline-flex items-center gap-2 rounded-md bg-[#265399] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D427C]"
              >
                {lang === 'pt' ? 'Conhecer a equipa' : 'Meet the team'}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/documentos"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#182649] transition-colors hover:bg-slate-50"
              >
                {lang === 'pt' ? 'Ver documentos' : 'View documents'}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={asset('assets/photos/ground-station.png')}
                  alt={lang === 'pt' ? 'Operações de estação de solo' : 'Ground station operations'}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-500">
                {lang === 'pt'
                  ? 'Estação de solo e telemetria · Coimbra'
                  : 'Ground station & telemetry · Coimbra'}
              </figcaption>
            </figure>
          </div>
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

      {/* Timeline 2021-2026 */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'pt' ? 'Percurso' : 'Timeline'}
            title={lang === 'pt' ? 'Marcos de 2021 a 2026' : 'Milestones from 2021 to 2026'}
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

      {/* Values */}
      <section className="bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={t(homeContent.values.eyebrow)}
            title={t(homeContent.values.title)}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {homeContent.values.items.map((value, idx) => (
              <div key={idx} className="rounded-lg border border-slate-200 bg-white p-6">
                <span className="font-[var(--font-heading)] text-xs font-bold text-[#265399]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 text-base font-bold text-[#182649]">{t(value.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {t(value.description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
