import { ArrowRight } from 'lucide-react';
import { Link } from '../components/links';
import { useLanguage } from '../context/LanguageContext';

export function NotFoundPage() {
  const { lang } = useLanguage();
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
      <h1 className="text-3xl font-extrabold tracking-tight text-[#182649] sm:text-4xl">
        {lang === 'pt' ? 'Esta página não existe' : 'This page does not exist'}
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
        {lang === 'pt'
          ? 'O endereço pode ter mudado ou estar mal escrito.'
          : 'The address may have changed or been mistyped.'}
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#265399] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1D427C]"
      >
        {lang === 'pt' ? 'Ir para o início' : 'Go to the home page'}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
