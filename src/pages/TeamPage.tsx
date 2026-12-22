import { Link } from '../components/links';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { aboutContent, departmentsData } from '../data/about';
import { useLanguage } from '../context/LanguageContext';
import { SectionHeader } from '../components/SectionHeader';
import { Photo } from '../components/Photo';

export function TeamPage() {
  const { lang, t } = useLanguage();

  const cultureItems = [
    {
      title: { pt: 'Aprendizagem pelo fazer', en: 'Learning by doing' },
      description: {
        pt: 'Cada membro entra diretamente em projetos reais, acompanhado por colegas mais experientes e revisões técnicas.',
        en: 'Every member joins real projects directly, mentored by experienced peers and formal technical reviews.',
      },
    },
    {
      title: { pt: 'Equipas multidisciplinares', en: 'Multidisciplinary teams' },
      description: {
        pt: 'Reunimos estudantes de Física, Engenharia, Direito, Economia, Letras e Psicologia em torno do mesmo objetivo.',
        en: 'We unite students from Physics, Engineering, Law, Economics, Arts, and Psychology around one mission.',
      },
    },
    {
      title: { pt: 'Autonomia & rigor', en: 'Autonomy & rigor' },
      description: {
        pt: 'Sem horários rígidos, com objetivos claros, documentação estruturada e foco em entregar valor real.',
        en: 'Flexible schedules paired with clear milestones, structured documentation, and real-world delivery.',
      },
    },
  ];

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white py-14 md:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#265399]">
              {lang === 'pt' ? 'A Nossa Equipa' : 'Our Team'}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#182649] sm:text-4xl">
              {t(aboutContent.departmentsTitle)}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
              {t(aboutContent.departmentsSubtitle)}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/recrutamento"
                className="inline-flex items-center gap-2 rounded-md bg-[#265399] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D427C]"
              >
                {lang === 'pt' ? 'Junta-te à equipa' : 'Join the team'}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/projetos"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#182649] transition-colors hover:bg-slate-50"
              >
                {lang === 'pt' ? 'Ver projetos' : 'Explore projects'}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <Photo
                  src="assets/real/pollux-team.jpg"
                  alt={lang === 'pt' ? 'Equipa da Pollux Space' : 'Pollux Space team'}
                  sizes="(min-width: 1152px) 528px, (min-width: 1024px) 46vw, 92vw"
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-500">
                {lang === 'pt'
                  ? 'Equipa da Pollux Space · Universidade de Coimbra'
                  : 'Pollux Space team · University of Coimbra'}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'pt' ? 'Organização' : 'Organization'}
            title={lang === 'pt' ? 'Os nossos 5 departamentos' : 'Our 5 departments'}
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {departmentsData.map((dept) => (
              <div
                key={dept.id}
                className="flex flex-col rounded-lg border border-slate-200 bg-white p-6"
              >
                <span className="inline-flex w-fit items-center rounded border border-[#C8E0EC] bg-[#EDF5FA] px-2 py-0.5 font-heading text-xs font-bold text-[#182649]">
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

      {/* How Pollux Works */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={lang === 'pt' ? 'Cultura' : 'Culture'}
            title={lang === 'pt' ? 'Como funciona a Pollux' : 'How Pollux works'}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {cultureItems.map((item, idx) => (
              <div key={idx} className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-6">
                <CheckCircle2 className="h-5 w-5 text-[#265399]" />
                <h3 className="mt-4 text-lg font-bold text-[#182649]">{t(item.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {t(item.description)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
