import React, { createContext, useContext, useState, useEffect } from 'react';
import i18n from './i18n-config';
import { detectLanguage, LANGUAGES } from './i18n';

const LanguageContext = createContext(null);

// Español es el idioma principal del sitio. Fuera de México se sirve inglés.
// Los rastreadores reciben siempre español para que la indexación coincida con el canonical.
const CRAWLER = /bot|crawl|spider|slurp|gptbot|claudebot|perplexity|anthropic|google-extended|ccbot|bingpreview/i;

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('es');

  useEffect(() => {
    const apply = (next) => {
      setLang(next);
      if (i18n.language !== next) i18n.changeLanguage(next);
    };

    // El idioma del sitio es español: se fija antes de cualquier detección.
    apply('es');

    if (CRAWLER.test(navigator.userAgent || '')) return;

    let cancelled = false;

    fetch('https://ipwho.is/?fields=success,country_code')
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        if (data?.success === false || !data?.country_code) {
          apply(detectLanguage());
          return;
        }
        apply(data.country_code === 'MX' ? 'es' : 'en');
      })
      .catch(() => {
        if (!cancelled) apply(detectLanguage());
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const changeLang = (newLang) => {
    setLang(newLang);
    if (i18n.language !== newLang) i18n.changeLanguage(newLang);
  };

  return (
    <LanguageContext.Provider value={{ lang, changeLang, languages: LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}