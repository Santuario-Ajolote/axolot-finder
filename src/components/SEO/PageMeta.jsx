import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { GEO_ENTITIES, GEO_SECONDARY_TERMS } from '@/lib/geoSemanticMap';

export default function PageMeta({ 
  title, 
  description, 
  keywords, 
  ogImage, 
  canonical,
  alternateCanonical,
  schema,
  schemaData,
  geo,
  lang = 'es',
  ogType = 'website'
}) {
  const { i18n } = useTranslation();
  const currentLang = i18n.language || lang;
  const finalSchema = schema || schemaData;

  useEffect(() => {
    // Title
    document.title = title || 'Santuario Ajolote — Conservación del Ajolote en Xochimilco';
    
    // Meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) metaDescription.setAttribute('content', description);
    
    // Meta keywords — se enriquecen con el mapa semántico GEO
    const geoKeywords = [
      ...GEO_ENTITIES.filter(e => e.prioridad <= 2).map(e => e.entidad),
      ...GEO_SECONDARY_TERMS.slice(0, 30),
    ].join(', ');
    const finalKeywords = keywords ? `${keywords}, ${geoKeywords}` : geoKeywords;
    if (finalKeywords) {
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.name = 'keywords';
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.setAttribute('content', finalKeywords);
    }
    
    // Open Graph
    const updateMeta = (property, content) => {
      let meta = document.querySelector(`meta[property="${property}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('property', property);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    updateMeta('og:title', title);
    updateMeta('og:description', description);
    updateMeta('og:type', ogType);
    updateMeta('og:locale', currentLang === 'en' ? 'en_US' : 'es_MX');
    if (ogImage) updateMeta('og:image', ogImage);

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
      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.rel = 'canonical';
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.href = canonical;
    }

    // hreflang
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
    if (alternateCanonical) {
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
    
    // JSON-LD Schema
    if (finalSchema) {
      let script = document.querySelector('script[data-schema="page"]');
      if (script) script.remove();
      
      const newScript = document.createElement('script');
      newScript.type = 'application/ld+json';
      newScript.setAttribute('data-schema', 'page');
      newScript.textContent = JSON.stringify(finalSchema);
      document.head.appendChild(newScript);
    }

    // Language attribute
    document.documentElement.lang = currentLang;
  }, [title, description, keywords, ogImage, canonical, alternateCanonical, finalSchema, geo, currentLang, ogType]);

  return null;
}