import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Globe } from 'lucide-react';
import SeoHead from '@/components/SEO/SeoHead';
import BatallaExperiencias from '@/components/batalla-por-la-playa/BatallaExperiencias';
import { IMAGES, META } from '@/lib/batallaPlayaContent';

export default function TurismoPlayaCocinas() {
  const [lang, setLang] = useState('es');
  const isEs = lang === 'es';
  const toggleLang = () => setLang(prev => prev === 'es' ? 'en' : 'es');

  const seo = {
    title: isEs
      ? 'Experiencias Turísticas — Batalla por la Playa | Playa Las Cocinas, Punta de Mita'
      : 'Tourist Experiences — Battle for the Beach | Playa Las Cocinas, Punta de Mita',
    description: isEs
      ? 'Hospedaje, surf, snorkel, pesca, tour gastronómico, vuelo de dron, amanecer en la playa y más. Turismo responsable que financia la defensa de la costa mexicana.'
      : 'Lodging, surf, snorkel, fishing, food tour, drone flight, beach sunrise and more. Responsible tourism that funds the defense of the Mexican coast.',
    keywords: 'turismo Punta de Mita, experiencias turísticas Playa Las Cocinas, surf Nayarit, snorkel, pesca, turismo responsable, cooperativismo, amanecer en la playa',
    canonical: 'https://axolotfinder.org/playacocinas/turismo',
    alternateCanonical: 'https://axolotfinder.org/playacocinas/turismo',
    ogImage: IMAGES.surf2,
    ogType: 'website',
    lang: lang,
    geo: {
      region: 'MX-NAY',
      placename: 'Playa Las Cocinas, Punta de Mita, Bahía de Banderas, Nayarit, México',
      position: '20.77;-105.53',
    },
    schema: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'TouristDestination',
          name: 'Experiencias Turísticas — Batalla por la Playa',
          description: 'Turismo responsable en Playa Las Cocinas, Punta de Mita, Nayarit.',
          geo: { '@type': 'GeoCoordinates', latitude: 20.77, longitude: -105.53 },
          address: { '@type': 'PostalAddress', addressLocality: 'Punta de Mita', addressRegion: 'Nayarit', addressCountry: 'MX' },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://axolotfinder.org' },
            { '@type': 'ListItem', position: 2, name: 'Batalla por la Playa', item: 'https://axolotfinder.org/playacocinas' },
            { '@type': 'ListItem', position: 3, name: 'Turismo', item: 'https://axolotfinder.org/playacocinas/turismo' },
          ],
        },
      ],
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <SeoHead {...seo} />

      {/* Breadcrumb */}
      <div className="bg-emerald-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 text-xs">
          <Link to="/" className="hover:text-amber-300">Inicio</Link>
          <span>›</span>
          <Link to="/playacocinas" className="hover:text-amber-300">Batalla por la Playa</Link>
          <span>›</span>
          <span className="text-amber-300">{isEs ? 'Turismo' : 'Tourism'}</span>
          <button onClick={toggleLang} className="ml-auto flex items-center gap-1 text-amber-300 hover:text-white">
            <Globe className="w-3 h-3" /> {isEs ? 'EN' : 'ES'}
          </button>
        </div>
      </div>

      {/* Mini hero */}
      <section className="relative h-40 sm:h-52 overflow-hidden">
        <img src={IMAGES.surf2} alt="Surf en Playa Las Cocinas" className="w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/70 to-teal-700/40" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 w-full">
            <Link to="/playacocinas" className="inline-flex items-center gap-1 text-white/80 text-xs mb-2 hover:text-white">
              <ArrowLeft className="w-3 h-3" /> {isEs ? 'Volver a Batalla por la Playa' : 'Back to Battle for the Beach'}
            </Link>
            <h1 className="font-heading text-2xl sm:text-4xl font-bold text-white drop-shadow-lg">
              {isEs ? 'Experiencias Turísticas' : 'Tourist Experiences'}
            </h1>
            <p className="text-xs sm:text-sm text-cyan-50 mt-1">
              {isEs ? 'Playa Las Cocinas · Punta de Mita · Nayarit' : 'Playa Las Cocinas · Punta de Mita · Nayarit'}
            </p>
          </div>
        </div>
      </section>

      <BatallaExperiencias lang={lang} />
    </div>
  );
}