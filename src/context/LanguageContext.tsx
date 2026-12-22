import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode } from 'react';
import type { Lang, Localized } from '../data/types';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: <T = string>(value: Localized<T>) => T;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = 'pollux-lang';

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Pages are built in Portuguese, so the first render has to be Portuguese too.
  const [lang, setLangState] = useState<Lang>('pt');

  useLayoutEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === 'en') setLangState('en');
    } catch {
      // Storage blocked: the choice lasts for this visit only.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // As above.
    }
  };
  const t = <T = string>(value: Localized<T>): T => value[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return ctx;
}
