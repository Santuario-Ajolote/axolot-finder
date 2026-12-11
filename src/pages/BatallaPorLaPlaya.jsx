import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SeoHead from '@/components/SEO/SeoHead';
import BatallaNav from '@/components/batalla-por-la-playa/BatallaNav';
import BatallaHero from '@/components/batalla-por-la-playa/BatallaHero';
import BatallaQueOcurrio from '@/components/batalla-por-la-playa/BatallaQueOcurrio';
import BatallaZofemat from '@/components/batalla-por-la-playa/BatallaZofemat';
import BatallaTimeline from '@/components/batalla-por-la-playa/BatallaTimeline';
import BatallaImpacto from '@/components/batalla-por-la-playa/BatallaImpacto';
import BatallaComunidad from '@/components/batalla-por-la-playa/BatallaComunidad';
import BatallaEscazu from '@/components/batalla-por-la-playa/BatallaEscazu';
import BatallaBatallaNoTermino from '@/components/batalla-por-la-playa/BatallaBatallaNoTermino';

import BatallaAlertaVisual from '@/components/batalla-por-la-playa/BatallaAlertaVisual';
import BatallaExperiencias from '@/components/batalla-por-la-playa/BatallaExperiencias';
import BatallaGaleria from '@/components/batalla-por-la-playa/BatallaGaleria';
import BatallaCTA from '@/components/batalla-por-la-playa/BatallaCTA';
import { IMAGES } from '@/lib/batallaPlayaContent';

export default function BatallaPorLaPlaya() {
  const [lang, setLang] = useState('es');
  const toggleLang = () => setLang(prev => prev === 'es' ? 'en' : 'es');

  const seo = {
    title: lang === 'es'
      ? 'Batalla por la Playa | Playa Las Cocinas, Punta de Mita, Nayarit'
      : 'Battle for the Beach | Playa Las Cocinas, Punta de Mita, Mexico',
    description: lang === 'es'
      ? 'Conoce la historia de Batalla por la Playa en Playa Las Cocinas, Punta de Mita, Nayarit: defensa comunitaria, justicia ambiental, ZOFEMAT, restauración y turismo responsable.'
      : 'Discover the Battle for the Beach at Playa Las Cocinas, Punta de Mita, Mexico — a story of community organizing, environmental justice, coastal protection and responsible tourism.',
    keywords: 'Playa Las Cocinas, Batalla por la Playa, Punta de Mita, Nayarit, Bahía de Banderas, ZOFEMAT, zona federal marítimo terrestre, defensa de playas, justicia ambiental, turismo responsable, conservación de playas, restauración Playa Las Cocinas',
    canonical: 'https://axolotfinder.org/playacocinas',
    alternateCanonical: 'https://axolotfinder.org/playacocinas',
    ogImage: IMAGES.aerea,
    ogType: 'article',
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
          '@type': 'Article',
          headline: lang === 'es' ? 'Batalla por la Playa — Playa Las Cocinas, Punta de Mita, Nayarit' : 'Battle for the Beach — Playa Las Cocinas, Punta de Mita, Mexico',
          description: lang === 'es'
            ? 'La historia de una comunidad que se organizó para defender una playa, el acceso público y el ecosistema costero.'
            : 'The story of a community that organized to defend a beach, public access, and the coastal ecosystem.',
          author: { '@type': 'Organization', name: 'Santuario Ajolote' },
          publisher: { '@type': 'Organization', name: 'Santuario Ajolote' },
          datePublished: '2026-10-07',
          dateModified: '2026-10-07',
          image: IMAGES.heroProtesta,
          inLanguage: lang === 'es' ? 'es-MX' : 'en-US',
          about: [
            { '@type': 'Place', name: 'Playa Las Cocinas', geo: { '@type': 'GeoCoordinates', latitude: 20.77, longitude: -105.53 }, address: { '@type': 'PostalAddress', addressLocality: 'Punta de Mita', addressRegion: 'Nayarit', addressCountry: 'MX' } },
            { '@type': 'Thing', name: 'Batalla por la Playa' },
          ],
        },
        {
          '@type': 'TouristAttraction',
          name: 'Playa Las Cocinas — Batalla por la Playa',
          description: 'Sitio de defensa comunitaria y restauración costera en Punta de Mita, Nayarit.',
          touristType: 'Ecoturismo / Turismo responsable',
          geo: { '@type': 'GeoCoordinates', latitude: 20.77, longitude: -105.53 },
          address: { '@type': 'PostalAddress', addressLocality: 'Punta de Mita', addressRegion: 'Nayarit', addressCountry: 'MX' },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://axolotfinder.org' },
            { '@type': 'ListItem', position: 2, name: 'Turismo Responsable', item: 'https://axolotfinder.org/turismo-responsable' },
            { '@type': 'ListItem', position: 3, name: 'Batalla por la Playa', item: 'https://axolotfinder.org/turismo-responsable/batalla-por-la-playa' },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            { '@type': 'Question', name: '¿Dónde está Playa Las Cocinas?', acceptedAnswer: { '@type': 'Answer', text: 'Playa Las Cocinas se encuentra en Punta de Mita, municipio de Bahía de Banderas, Nayarit, México.' } },
            { '@type': 'Question', name: '¿Qué es Batalla por la Playa?', acceptedAnswer: { '@type': 'Answer', text: 'Es el movimiento ciudadano surgido alrededor de la defensa de Playa Las Cocinas y del territorio costero de Punta de Mita.' } },
            { '@type': 'Question', name: '¿Qué son los 20 metros de ZOFEMAT?', acceptedAnswer: { '@type': 'Answer', text: 'La Zona Federal Marítimo Terrestre (ZOFEMAT) es una franja de 20 metros de ancho medida desde la línea de marea alta hacia tierra firme. Es un bien de uso público administrado por el gobierno federal.' } },
            { '@type': 'Question', name: '¿La playa es propiedad privada?', acceptedAnswer: { '@type': 'Answer', text: 'No. Una concesión permite determinados usos bajo condiciones específicas, pero no convierte automáticamente el espacio federal en propiedad privada ni autoriza cualquier obra.' } },
            { '@type': 'Question', name: '¿Qué ocurrió con la concesión?', acceptedAnswer: { '@type': 'Answer', text: 'SEMARNAT anunció su revocación el 20 de julio de 2026 debido a incumplimientos de las condiciones de la concesión de Cantiles de Mita.' } },
            { '@type': 'Question', name: '¿La playa ya fue restaurada?', acceptedAnswer: { '@type': 'Answer', text: 'No. La revocación de la concesión no equivale automáticamente a restauración física. El proceso de restauración continúa siendo un tema central.' } },
          ],
        },
      ],
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <SeoHead {...seo} />

      {/* Breadcrumb / Back */}
      <div className="bg-emerald-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center gap-2 text-xs">
          <Link to="/" className="hover:text-amber-300">Inicio</Link>
          <span>›</span>
          <Link to="/turismo-responsable" className="hover:text-amber-300">Turismo Responsable</Link>
          <span>›</span>
          <span className="text-amber-300">Batalla por la Playa</span>
        </div>
      </div>

      <BatallaNav lang={lang} onToggleLang={toggleLang} />

      <BatallaHero lang={lang} />
      <BatallaAlertaVisual lang={lang} />
      <BatallaQueOcurrio lang={lang} />
      <BatallaZofemat lang={lang} />
      <BatallaTimeline lang={lang} />
      <BatallaImpacto lang={lang} />
      <BatallaEscazu lang={lang} />
      <BatallaBatallaNoTermino lang={lang} />
      <BatallaGaleria lang={lang} />
      <BatallaCTA lang={lang} />
    </div>
  );
}