import { useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { getLanguageDirection, type Language } from '@/i18n';

export function useLanguage() {
  const { i18n, t } = useTranslation();

  const currentLanguage = i18n.language as Language;
  const isRTL = currentLanguage === 'ar';
  const direction = getLanguageDirection(currentLanguage);

  const setLanguage = useCallback(
    (lang: Language) => {
      i18n.changeLanguage(lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = getLanguageDirection(lang);
      localStorage.setItem('i18nextLng', lang);
    },
    [i18n]
  );

  useEffect(() => {
    const savedLang = localStorage.getItem('i18nextLng') as Language | null;
    if (savedLang) {
      setLanguage(savedLang);
    } else {
      document.documentElement.dir = direction;
      document.documentElement.lang = currentLanguage;
    }
  }, []);

  return {
    currentLanguage,
    isRTL,
    direction,
    setLanguage,
    t,
    i18n,
  };
}
