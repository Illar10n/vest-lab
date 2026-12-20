import { useState, useEffect } from 'react';
import { translations, pickLang } from '../i18n/translations';
import { LanguageContext } from './useLanguage';

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('vest-lab-lang');
    return saved && translations[saved] ? saved : 'ru';
  });

  useEffect(() => {
    localStorage.setItem('vest-lab-lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = translations[lang];
  const loc = (val) => pickLang(val, lang);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, loc }}>
      {children}
    </LanguageContext.Provider>
  );
}