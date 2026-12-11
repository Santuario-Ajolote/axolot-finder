import { useEffect, useState } from 'react';

// Español por defecto. Si la IP del visitante es de fuera de México, inglés.
// Si la geolocalización falla, se usa el idioma del navegador.
export default function useVisitorLanguage() {
  const [lang, setLang] = useState('es');

  useEffect(() => {
    let cancelled = false;

    fetch('https://ipwho.is/?fields=success,country_code')
      .then((res) => res.json())
      .then((data) => {
        if (cancelled || data?.success === false || !data?.country_code) return;
        setLang(data.country_code === 'MX' ? 'es' : 'en');
      })
      .catch(() => {
        if (cancelled) return;
        const navLang = (navigator.language || 'es').toLowerCase();
        setLang(navLang.startsWith('es') ? 'es' : 'en');
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return lang;
}