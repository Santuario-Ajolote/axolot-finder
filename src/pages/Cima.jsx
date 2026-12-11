import React from 'react';
import { Link } from 'react-router-dom';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo } from '@/lib/seoConfig';
import CimaHero from '@/components/cima/CimaHero';
import CimaAbout from '@/components/cima/CimaAbout';
import CimaAxes from '@/components/cima/CimaAxes';
import CimaTerritories from '@/components/cima/CimaTerritories';
import CimaProjects from '@/components/cima/CimaProjects';
import CimaScience from '@/components/cima/CimaScience';
import CimaPeople from '@/components/cima/CimaPeople';
import CimaParticipate from '@/components/cima/CimaParticipate';
import CimaSocial from '@/components/cima/CimaSocial';

const SEO_FALLBACK = {
  title: 'CIMA A.C. | Asociación civil ambiental en México — Santuario Ajolote',
  description:
    'CIMA A.C. (Comunidad Independiente de Manejo Ambiental) es una asociación civil mexicana sin fines de lucro constituida en 2023. Ciencia ciudadana, restauración ecológica y justicia socioambiental en Xochimilco y San Gregorio Atlapulco.',
  keywords:
    'CIMA A.C., asociación civil ambiental México, justicia ambiental comunitaria, ciencia ciudadana México, conservación Xochimilco, restauración ecológica, biofiltros humedales',
  canonical: 'https://axolotfinder.org/cima',
  ogType: 'website',
};

const NAV = [
  { href: '#nosotros', label: 'Qué es CIMA' },
  { href: '#ejes', label: 'Qué hacemos' },
  { href: '#territorios', label: 'Territorios' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#ciencia', label: 'Ciencia' },
  { href: '#personas', label: 'Personas' },
  { href: '#participa', label: 'Participa' },
  { href: '#contacto', label: 'Contacto' },
];

const SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'NGO',
      name: 'Comunidad Independiente de Manejo Ambiental, Asociación Civil',
      alternateName: 'CIMA A.C.',
      url: 'https://axolotfinder.org/cima',
      email: 'gerardtraverse@cimaac.org',
      foundingDate: '2023-01-25',
      areaServed: 'México',
      description:
        'Asociación civil mexicana sin fines de lucro dedicada a la conservación, la ciencia ciudadana y la justicia socioambiental.',
    },
    {
      '@type': 'WebPage',
      name: 'CIMA A.C. — El medio ambiente es una causa social',
      url: 'https://axolotfinder.org/cima',
      inLanguage: 'es-MX',
      isPartOf: { '@type': 'WebSite', name: 'Santuario Ajolote · AxolotlFinder', url: 'https://axolotfinder.org' },
    },
  ],
};

export default function Cima() {
  const seo = getPageSeo('cima', 'es') || SEO_FALLBACK;

  return (
    <div className="bg-white">
      <SeoHead {...seo} schema={SCHEMA} />

      <CimaHero />

      {/* Micro-navegación interna */}
      <nav aria-label="Secciones de la página CIMA" className="sticky top-16 z-30 bg-white/95 backdrop-blur border-b border-emerald-100">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 flex gap-1 overflow-x-auto py-2">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="whitespace-nowrap text-[11px] sm:text-xs font-semibold text-[#0B1C29]/75 rounded-full px-2.5 py-1 hover:bg-emerald-50 hover:text-[#16725B] transition-colors"
            >
              {n.label}
            </a>
          ))}
        </div>
      </nav>

      <CimaAbout />
      <CimaAxes />
      <CimaTerritories />
      <CimaProjects />
      <CimaScience />
      <CimaPeople />
      <CimaParticipate />
      <CimaSocial />

      <footer className="border-t border-emerald-100 bg-[#F4F3E9]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-[11px] text-foreground/60 leading-relaxed max-w-xl">
            CIMA A.C. · Comunidad Independiente de Manejo Ambiental, Asociación Civil. Sitio informativo; no sustituye
            asesoría legal ni diagnóstico técnico.
          </p>
          <div className="flex items-center gap-3 text-[11px] font-semibold">
            <Link to="/quienes-somos" className="text-[#16725B] hover:underline">
              Quiénes somos
            </Link>
            <Link to="/" className="text-[#16725B] hover:underline">
              Inicio
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}