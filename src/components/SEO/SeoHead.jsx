import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function SeoHead({
  title,
  description,
  keywords,
  canonical,
  alternateCanonical,
  ogImage,
  ogType = 'website',
  schema = null,
  lang,
  geo = null
}) {
  const { i18n } = useTranslation();
  const currentLang = lang || i18n?.language || 'es';

  useEffect(() => {
    // Title
    document.title = title;

    // Meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description;

    // Meta keywords
    if (keywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.name = 'keywords';
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.content = keywords;
    }

    // Open Graph
    const updateMeta = (property, content) => {
      let meta = document.querySelector(`meta[property="${property}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('property', property);
        document.head.appendChild(meta);
      }
      meta.content = content;
    };

    updateMeta('og:title', title);
    updateMeta('og:description', description);
    updateMeta('og:type', ogType);
    updateMeta('og:locale', currentLang === 'en' ? 'en_US' : 'es_MX');
    if (ogImage) updateMeta('og:image', ogImage);
    updateMeta('og:site_name', 'Santuario Ajolote');
    if (canonical) updateMeta('og:url', canonical);

    // Twitter Card
    const updateTwitter = (name, content) => {
      let meta = document.querySelector(`meta[name="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.name = name;
        document.head.appendChild(meta);
      }
      meta.content = content;
    };
    updateTwitter('twitter:card', 'summary_large_image');
    updateTwitter('twitter:title', title);
    updateTwitter('twitter:description', description);
    if (ogImage) updateTwitter('twitter:image', ogImage);

    // Canonical
    if (canonical) {
      let link = document.querySelector('link[rel="canonical"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'canonical';
        document.head.appendChild(link);
      }
      link.href = canonical;
    }

    // hreflang — dominio principal (es, en, x-default)
    const updateHreflang = (hreflang, href) => {
      let link = document.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`);
      if (!link) {
        link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = hreflang;
        document.head.appendChild(link);
      }
      link.href = href;
    };

    if (canonical) {
      updateHreflang('es', canonical);
      updateHreflang('x-default', canonical);
    }
    // Solo declarar "en" si apunta a una URL realmente distinta:
    // una misma URL con dos hreflang es un error para Google.
    if (alternateCanonical && alternateCanonical !== canonical) {
      updateHreflang('en', alternateCanonical);
    }

    // Geo tags
    if (geo) {
      const updateGeoMeta = (name, content) => {
        let meta = document.querySelector(`meta[name="${name}"]`);
        if (!meta) {
          meta = document.createElement('meta');
          meta.name = name;
          document.head.appendChild(meta);
        }
        meta.content = content;
      };
      if (geo.region) updateGeoMeta('geo.region', geo.region);
      if (geo.placename) updateGeoMeta('geo.placename', geo.placename);
      if (geo.position) {
        updateGeoMeta('geo.position', geo.position);
        updateGeoMeta('ICBM', geo.position);
      }
    }

    // JSON-LD Schema — si la página no define uno propio, se genera uno base
    const finalSchema = schema || (canonical ? {
      '@context': 'https://schema.org',
      '@type': ogType === 'article' ? 'Article' : 'WebPage',
      name: title,
      ...(ogType === 'article' ? { headline: title } : {}),
      description,
      url: canonical,
      inLanguage: currentLang === 'en' ? 'en' : 'es-MX',
      isPartOf: { '@type': 'WebSite', name: 'Santuario Ajolote · Axolot Finder', url: 'https://axolotfinder.org' },
      publisher: {
        '@type': 'Organization',
        name: 'Santuario Ajolote · CIMA A.C.',
        url: 'https://axolotfinder.org/cima',
        logo: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/7c2ee6c6f_Logotipopositivo2.png',
      },
      ...(ogImage ? { image: ogImage } : {}),
      ...(geo ? {
        contentLocation: {
          '@type': 'Place',
          name: geo.placename || 'Xochimilco, Ciudad de México',
          address: { '@type': 'PostalAddress', addressLocality: 'Xochimilco', addressRegion: 'Ciudad de México', addressCountry: 'MX' },
          ...(geo.position ? { geo: { '@type': 'GeoCoordinates', latitude: Number(geo.position.split(';')[0]), longitude: Number(geo.position.split(';')[1]) } } : {}),
        },
      } : {}),
    } : null);

    if (finalSchema) {
      let scriptSchema = document.querySelector('script[data-schema="page"]');
      if (!scriptSchema) {
        scriptSchema = document.createElement('script');
        scriptSchema.type = 'application/ld+json';
        scriptSchema.setAttribute('data-schema', 'page');
        document.head.appendChild(scriptSchema);
      }
      scriptSchema.textContent = JSON.stringify(finalSchema);
    }

    // Language attribute
    document.documentElement.lang = currentLang;

  }, [title, description, keywords, canonical, alternateCanonical, ogImage, ogType, schema, currentLang, geo]);

  return null;
}