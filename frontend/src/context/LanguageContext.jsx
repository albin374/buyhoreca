import { useEffect, useState } from 'react';
import { TRANSLATIONS } from '../data/translations';
import { LanguageContext } from './useLanguage';

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');
  const isRtl = lang === 'ar';

  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRtl]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isRtl,
        toggleLanguage,
        t: TRANSLATIONS[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}
