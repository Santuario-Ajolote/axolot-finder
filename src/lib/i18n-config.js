import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import esCommon from '../locales/es/common.json';
import enCommon from '../locales/en/common.json';
import esScience from '../locales/es/science.json';
import enScience from '../locales/en/science.json';

const resources = {
  es: {
    common: esCommon,
    science: esScience,
  },
  en: {
    common: enCommon,
    science: enScience,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'es',
    defaultNS: 'common',
    interpolation: { escapeValue: false },
    detection: {
      order: ['path', 'localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  });

export default i18n;