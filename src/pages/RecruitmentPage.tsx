import { useState } from 'react';
import { ChevronDown, ExternalLink, Mail } from 'lucide-react';
import { recruitmentContent, recruitmentFaq, recruitmentLinks } from '../data/recruitment';
import { departmentsData } from '../data/about';
import { siteMeta } from '../data/site';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/SectionHeader';
import { asset } from '../lib/assets';

export function RecruitmentPage() {
  const { lang, t } = useLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white py-14 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#265399]">
              {t(recruitmentContent.eyebrow)}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#182649] sm:text-4xl">
              {t(recruitmentContent.title)}
            </h1>
            <p className="mt-3 max-w-xl text-lg font-medium text-[#265399]">
              {t(recruitmentContent.subtitle)}
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              {t(recruitmentContent.intro)}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={recruitmentLinks.joinForm}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-[#265399] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D427C]"
              >
                {t(recruitmentContent.primaryFormCta)}
                <ExternalLink className="h-4 w-4" />
              </a>
              <a
                href={recruitmentLinks.spontaneousForm}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#182649] bg-white px-5 py-3 text-sm font-semibold text-[#182649] transition-colors hover:bg-[#EDF5FA]"
              >
                {t(recruitmentContent.spontaneousFormCta)}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-3 text-xs text-slate-500">
              {lang === 'pt' ? 'Dúvidas? ' : 'Questions? '}
              <a
                href={`mailto:${siteMeta.emails.recruitment}`}
                className="font-medium text-[#265399] hover:underline"
              >
                {siteMeta.emails.recruitment}
              </a>
            </p>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={asset('assets/photos/genspace-outreach.png')}
                  alt={lang === 'pt' ? 'Estudantes e membros da Pollux Space' : 'Pollux Space students and members'}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-500">
                {lang === 'pt'
                  ? 'Aberto a estudantes de qualquer faculdade da Universidade de Coimbra'
                  : 'Open to students from any faculty at the University of Coimbra'}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Departments to Join */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'pt' ? 'Equipas' : 'Teams'}
            title={lang === 'pt' ? 'Departamentos onde podes contribuir' : 'Departments you can join'}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {departmentsData.map((dept) => (
              <div
                key={dept.id}
                className="rounded-lg border border-slate-200 bg-white p-6"
              >
                <span className="inline-flex rounded border border-[#C8E0EC] bg-[#EDF5FA] px-2 py-0.5 font-[var(--font-heading)] text-xs font-bold text-[#182649]">
                  {dept.short}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#182649]">{t(dept.name)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {t(dept.description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainings & Events */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'pt' ? 'Desenvolvimento' : 'Development'}
            title={t(recruitmentContent.trainingsTitle)}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {recruitmentContent.trainings.map((item, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <span className="font-[var(--font-heading)] text-xs font-bold text-[#265399]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#182649]">{t(item.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {t(item.description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + Final CTA */}
      <section className="bg-[#F8FAFC] py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold text-[#182649]">
              {t(recruitmentContent.faqTitle)}
            </h2>
            <div className="mt-6 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
              {recruitmentFaq.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-[#182649] hover:bg-slate-50"
                      aria-expanded={isOpen}
                    >
                      <span>{t(item.q)}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm leading-relaxed text-slate-600">
                        {t(item.a)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg border border-slate-200 bg-[#182649] p-6 text-white sm:p-8">
              <h3 className="text-xl font-bold">{t(recruitmentContent.ctaTitle)}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {t(recruitmentContent.ctaDescription)}
              </p>
              <div className="mt-6 flex flex-col gap-2.5">
                <a
                  href={recruitmentLinks.joinForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-[#182649] transition-colors hover:bg-[#EDF5FA]"
                >
                  {t(recruitmentContent.primaryFormCta)}
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={recruitmentLinks.spontaneousForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#BEE1ED] hover:bg-white/5"
                >
                  {t(recruitmentContent.spontaneousFormCta)}
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${siteMeta.emails.recruitment}?subject=Candidatura%20Espont%C3%A2nea%20Pollux%20Space`}
                  className="mt-1 inline-flex items-center justify-center gap-2 text-xs font-medium text-[#BEE1ED] hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  {t(recruitmentContent.ctaButton)}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
