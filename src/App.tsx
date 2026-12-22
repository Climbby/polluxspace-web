import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { seoFor } from './lib/seo';
import { HomePage } from './pages/HomePage';
import { HistoryPage } from './pages/HistoryPage';
import { TeamPage } from './pages/TeamPage';
import { DocumentsPage } from './pages/DocumentsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { GenSpacePage } from './pages/GenSpacePage';
import { SocialActionPage } from './pages/SocialActionPage';
import { RecruitmentPage } from './pages/RecruitmentPage';
import { ContactsPage } from './pages/ContactsPage';
import { NotFoundPage } from './pages/NotFoundPage';

/** A new page starts at the top. Back and Forward keep the place you were at. */
function ScrollToTop() {
  const { pathname } = useLocation();
  const type = useNavigationType();
  useEffect(() => {
    if (type !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, type]);
  return null;
}

/** Keeps the tab title and description right when moving between pages or changing language. */
function PageHead() {
  const { pathname } = useLocation();
  const { lang } = useLanguage();
  useEffect(() => {
    const { title, description, url } = seoFor(pathname, lang);
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    if (url) document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
  }, [pathname, lang]);
  return null;
}

function SkipLink() {
  const { lang } = useLanguage();
  return (
    <a
      href="#conteudo"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[#182649] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
    >
      {lang === 'pt' ? 'Saltar para o conteúdo' : 'Skip to content'}
    </a>
  );
}

export function App() {
  return (
    <LanguageProvider>
      <ScrollToTop />
      <PageHead />
      <SkipLink />
      <div className="flex min-h-screen flex-col bg-white text-slate-900">
        <Navbar />
        <main id="conteudo" tabIndex={-1} className="flex-1 outline-none">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/historia" element={<HistoryPage />} />
            <Route path="/equipa" element={<TeamPage />} />
            <Route path="/documentos" element={<DocumentsPage />} />
            <Route path="/sobre" element={<Navigate to="/historia/" replace />} />
            <Route path="/projetos" element={<ProjectsPage />} />
            <Route path="/projetos/:slug" element={<ProjectDetailPage />} />
            <Route path="/servicos" element={<ServicesPage />} />
            <Route path="/genspace" element={<GenSpacePage />} />
            <Route path="/acao-social" element={<SocialActionPage />} />
            <Route path="/recrutamento" element={<RecruitmentPage />} />
            <Route path="/contactos" element={<ContactsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
