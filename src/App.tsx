import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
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

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <HashRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-white text-slate-900">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/historia" element={<HistoryPage />} />
              <Route path="/equipa" element={<TeamPage />} />
              <Route path="/documentos" element={<DocumentsPage />} />
              <Route path="/sobre" element={<Navigate to="/historia" replace />} />
              <Route path="/projetos" element={<ProjectsPage />} />
              <Route path="/projetos/:slug" element={<ProjectDetailPage />} />
              <Route path="/servicos" element={<ServicesPage />} />
              <Route path="/genspace" element={<GenSpacePage />} />
              <Route path="/acao-social" element={<SocialActionPage />} />
              <Route path="/recrutamento" element={<RecruitmentPage />} />
              <Route path="/contactos" element={<ContactsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </LanguageProvider>
  );
}
