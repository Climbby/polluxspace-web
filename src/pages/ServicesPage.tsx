import { Link } from 'react-router-dom';
import { ArrowRight, BarChart3, CheckCircle2, Cloud, Quote, Radio, Wrench } from 'lucide-react';
import { servicesData, servicesPageContent } from '../data/services';
import { testimonialsData } from '../data/credibility';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/SectionHeader';
import { asset } from '../lib/assets';

const iconMap = {
  balloon: Cloud,
  radio: Radio,
  chart: BarChart3,
  wrench: Wrench,
};

export function ServicesPage() {
  const { lang, t } = useLanguage();
  const clientTestimonial = testimonialsData.find((item) => item.type === 'client');

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white py-14 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#265399]">
              {t(servicesPageContent.eyebrow)}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#182649] sm:text-4xl">
              {t(servicesPageContent.title)}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              {t(servicesPageContent.description)}
            </p>
            <div className="mt-7">
              <Link
                to="/contactos?tipo=comercial"
                className="inline-flex items-center gap-2 rounded-md bg-[#265399] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D427C]"
              >
                {t(servicesPageContent.ctaButton)}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={asset('assets/photos/electronics-pcb.png')}
                  alt={lang === 'pt' ? 'Eletrónica e engenharia espacial' : 'Space electronics & engineering'}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-500">
                {lang === 'pt'
                  ? 'Desenvolvimento de hardware, PCBs e ensaios segundo normas ECSS'
                  : 'Hardware design, PCBs & testing aligned with ECSS standards'}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {servicesData.map((service) => {
              const Icon = iconMap[service.icon];
              return (
                <article
                  key={service.id}
                  className="flex flex-col rounded-lg border border-slate-200 bg-white p-6 sm:p-8"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#C8E0EC] bg-[#EDF5FA] text-[#182649]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-[#182649]">{t(service.title)}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {t(service.summary)}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {t(service.deliverables).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#265399]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'pt' ? 'Processo' : 'Process'}
            title={t(servicesPageContent.workflowTitle)}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {servicesPageContent.workflowSteps.map((step) => (
              <div key={step.step} className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-6">
                <span className="font-[var(--font-heading)] text-sm font-bold text-[#265399]">
                  {step.step}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#182649]">{t(step.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {t(step.description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EFACEC Testimonial + CTA */}
      <section className="bg-[#F8FAFC] py-16">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {clientTestimonial && (
            <article className="rounded-lg border border-[#C8E0EC] bg-[#EDF5FA] p-6 sm:p-8 lg:col-span-7">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#265399]">
                  {lang === 'pt' ? 'Testemunho de Cliente' : 'Client Testimonial'}
                </span>
                <Quote className="h-5 w-5 text-[#265399]" />
              </div>
              <blockquote className="mt-4 text-base leading-relaxed text-[#182649]">
                “{t(clientTestimonial.quote)}”
              </blockquote>
              <div className="mt-6 border-t border-[#C8E0EC] pt-4">
                <p className="font-[var(--font-heading)] text-sm font-bold text-[#182649]">
                  {clientTestimonial.author}
                </p>
                <p className="text-xs text-slate-600">{t(clientTestimonial.role)}</p>
              </div>
            </article>
          )}

          <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-[#182649] p-6 text-white sm:p-8 lg:col-span-5">
            <div>
              <h2 className="text-xl font-bold">{t(servicesPageContent.ctaTitle)}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {t(servicesPageContent.ctaDescription)}
              </p>
            </div>
            <div className="mt-6">
              <Link
                to="/contactos?tipo=comercial"
                className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-[#182649] transition-colors hover:bg-[#EDF5FA]"
              >
                {t(servicesPageContent.ctaButton)}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
