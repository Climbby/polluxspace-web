import { useLayoutEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Briefcase, Github, Instagram, Linkedin, Mail, MapPin, MessageSquare, Phone, Send } from 'lucide-react';
import { siteMeta } from '../data/site';
import { useLanguage } from '../context/LanguageContext';
import { LocationMap } from '../components/LocationMap';

export function ContactsPage() {
  const { lang, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState<'general' | 'commercial'>('general');
  const wantsCommercial = searchParams.get('tipo') === 'comercial';
  // After the first render, because the page is built without knowing the `?tipo=`.
  useLayoutEffect(() => {
    if (wantsCommercial) setTab('commercial');
  }, [wantsCommercial]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const targetEmail =
      tab === 'commercial' ? siteMeta.emails.commercial : siteMeta.emails.general;
    const prefix = tab === 'commercial' ? '[Comercial]' : '[Geral]';
    const bodyLines = [
      `${lang === 'pt' ? 'Nome' : 'Name'}: ${name}`,
      `Email: ${email}`,
      ...(tab === 'commercial' && company ? [`${lang === 'pt' ? 'Empresa' : 'Company'}: ${company}`] : []),
      '',
      message,
    ];
    const mailto = `mailto:${targetEmail}?subject=${encodeURIComponent(
      `${prefix} ${subject || (lang === 'pt' ? 'Contacto via website' : 'Website inquiry')}`,
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    window.location.href = mailto;
  };

  return (
    <div>
      {/* Header */}
      <section className="border-b border-slate-200 bg-white py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#265399]">
            {lang === 'pt' ? 'Contactos' : 'Contacts'}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#182649] sm:text-4xl">
            {lang === 'pt' ? 'Em que podemos ajudar?' : 'How can we help?'}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            {lang === 'pt'
              ? 'Escolhe o canal adequado para questões gerais, pedidos comerciais ou parcerias.'
              : 'Choose the right channel for general questions, business inquiries, or partnerships.'}
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Info Split */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2.5 text-[#182649]">
                <MessageSquare className="h-5 w-5 text-[#265399]" />
                <h2 className="text-lg font-bold">
                  {lang === 'pt' ? 'Questões Gerais' : 'General Inquiries'}
                </h2>
              </div>
              <p className="mt-2 text-sm text-slate-600">
                {lang === 'pt'
                  ? 'Dúvidas sobre a associação, eventos, imprensa ou recrutamento.'
                  : 'Questions about the association, events, press, or recruitment.'}
              </p>
              <a
                href={`mailto:${siteMeta.emails.general}`}
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#265399] hover:text-[#182649]"
              >
                <Mail className="h-4 w-4" />
                {siteMeta.emails.general}
              </a>
            </div>

            <div className="rounded-lg border border-[#C8E0EC] bg-[#EDF5FA] p-6">
              <div className="flex items-center gap-2.5 text-[#182649]">
                <Briefcase className="h-5 w-5 text-[#265399]" />
                <h2 className="text-lg font-bold">
                  {lang === 'pt'
                    ? 'Questões Comerciais / Parcerias'
                    : 'Business / Partnerships'}
                </h2>
              </div>
              <p className="mt-2 text-sm text-slate-700">
                {lang === 'pt'
                  ? 'Testes estratosféricos, eletrónica, telemetria, análise de dados e patrocínios.'
                  : 'Stratospheric testing, electronics, telemetry, data analysis, and sponsorships.'}
              </p>
              <a
                href={`mailto:${siteMeta.emails.commercial}`}
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#182649] hover:text-[#265399]"
              >
                <Mail className="h-4 w-4" />
                {siteMeta.emails.commercial}
              </a>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-6">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                {lang === 'pt' ? 'Morada & Contactos Diretos' : 'Address & Direct Contacts'}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#265399]" />
                  <span>{t(siteMeta.location)}</span>
                </li>
                {siteMeta.phones.map((phone) => (
                  <li key={phone.number} className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#265399]" />
                    <span>
                      <strong className="font-medium text-[#182649]">{t(phone.label)}:</strong>{' '}
                      {phone.number}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-slate-100 pt-4">
                <a
                  href={siteMeta.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#265399] hover:text-[#182649]"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  Instagram
                </a>
                <a
                  href={siteMeta.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#265399] hover:text-[#182649]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href={siteMeta.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#265399] hover:text-[#182649]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Static Mailto Form */}
          <div className="min-w-0 lg:col-span-7">
            <div className="rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex gap-2 rounded-md border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  aria-pressed={tab === 'general'}
                  onClick={() => setTab('general')}
                  className={`flex-1 rounded px-3 py-2 text-sm font-semibold transition-colors ${
                    tab === 'general'
                      ? 'bg-[#182649] text-white'
                      : 'text-slate-600 hover:text-[#182649]'
                  }`}
                >
                  {lang === 'pt' ? 'Questões Gerais' : 'General'}
                </button>
                <button
                  type="button"
                  aria-pressed={tab === 'commercial'}
                  onClick={() => setTab('commercial')}
                  className={`flex-1 rounded px-3 py-2 text-sm font-semibold transition-colors ${
                    tab === 'commercial'
                      ? 'bg-[#182649] text-white'
                      : 'text-slate-600 hover:text-[#182649]'
                  }`}
                >
                  {lang === 'pt' ? 'Comercial / Parcerias' : 'Business / Partners'}
                </button>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
                    >
                      {lang === 'pt' ? 'Nome' : 'Name'}
                    </label>
                    <input
                      id="contact-name"
                      autoComplete="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-base text-slate-900 sm:text-sm focus:border-[#265399] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      autoComplete="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-base text-slate-900 sm:text-sm focus:border-[#265399] focus:outline-none"
                    />
                  </div>
                </div>

                {tab === 'commercial' && (
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
                    >
                      {lang === 'pt' ? 'Empresa / Organização' : 'Company / Organization'}
                    </label>
                    <input
                      id="contact-company"
                      autoComplete="organization"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-base text-slate-900 sm:text-sm focus:border-[#265399] focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
                  >
                    {lang === 'pt' ? 'Assunto' : 'Subject'}
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-base text-slate-900 sm:text-sm focus:border-[#265399] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
                  >
                    {lang === 'pt' ? 'Mensagem' : 'Message'}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-slate-300 px-3 py-2 text-base text-slate-900 sm:text-sm focus:border-[#265399] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-md bg-[#265399] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D427C]"
                  >
                    <Send className="h-4 w-4" />
                    {lang === 'pt' ? 'Abrir email preenchido' : 'Open pre-filled email'}
                  </button>
                  <span className="text-xs text-slate-500">
                    {lang === 'pt'
                      ? 'Site estático: envia diretamente pelo teu cliente de email.'
                      : 'Static site: sends directly via your email client.'}
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Map */}
      <LocationMap />
    </div>
  );
}
