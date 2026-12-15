import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { siteMeta } from '../data/site';
import { useLanguage } from '../context/LanguageContext';

interface LocationMapProps {
  compact?: boolean;
}

export function LocationMap({ compact = false }: LocationMapProps) {
  const { lang, t } = useLanguage();

  return (
    <section className="border-t border-slate-200 bg-[#F8FAFC] py-14 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#265399]">
                {lang === 'pt' ? 'Localização' : 'Location'}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#182649] sm:text-3xl">
                {lang === 'pt' ? 'Onde nos encontrar' : 'Where to find us'}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {lang === 'pt'
                  ? 'A nossa sede fica no Departamento de Física da Universidade de Coimbra, no coração da Alta Universitária.'
                  : 'Our headquarters are located at the Department of Physics, University of Coimbra, in the historic upper campus.'}
              </p>

              <ul className="mt-6 space-y-3.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#265399]" />
                  <span>{t(siteMeta.location)}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#265399]" />
                  <div className="flex flex-col gap-1">
                    <a
                      href={`mailto:${siteMeta.emails.general}`}
                      className="font-medium text-[#182649] hover:text-[#265399]"
                    >
                      {siteMeta.emails.general}
                    </a>
                    <a
                      href={`mailto:${siteMeta.emails.commercial}`}
                      className="text-slate-600 hover:text-[#265399]"
                    >
                      {siteMeta.emails.commercial}
                    </a>
                  </div>
                </li>
                {!compact && (
                  <li className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#265399]" />
                    <span>{siteMeta.phones[0].number}</span>
                  </li>
                )}
              </ul>
            </div>

            <div className="mt-7">
              <a
                href={siteMeta.mapDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-[#182649] bg-white px-4 py-2.5 text-sm font-semibold text-[#182649] transition-colors hover:bg-[#EDF5FA]"
              >
                {lang === 'pt' ? 'Abrir no Google Maps' : 'Open in Google Maps'}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="h-full min-h-[280px] overflow-hidden rounded-lg border border-slate-200 bg-white sm:min-h-[340px]">
              <iframe
                title={
                  lang === 'pt'
                    ? 'Mapa — Departamento de Física, Universidade de Coimbra'
                    : 'Map — Department of Physics, University of Coimbra'
                }
                src={siteMeta.mapEmbedUrl}
                className="h-full min-h-[280px] w-full border-0 sm:min-h-[340px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
