import React from 'react';
import AccionesHero from '@/components/acciones/AccionesHero';
import VozDelHumedalAccionBanner from '@/components/acciones/VozDelHumedalAccionBanner';
import RescateChinampasBanner from '@/components/home/RescateChinampasBanner';
import ChileChicuaroteBanner from '@/components/home/ChileChicuaroteBanner';
import TortugaCasquitoBanner from '@/components/home/TortugaCasquitoBanner';
import BiofiltrosBanner from '@/components/home/BiofiltrosBanner';
import LaboratorioCoyoacanBanner from '@/components/home/LaboratorioCoyoacanBanner';
import TurismoResponsableAccionesBanner from '@/components/home/TurismoResponsableAccionesBanner';
import AccionesLegalesBanner from '@/components/home/AccionesLegalesBanner';
import CartaRamsarBanner from '@/components/home/CartaRamsarBanner';
import DonacionBanner from '@/components/home/DonacionBanner';
import VoluntariadoAccionesBanner from '@/components/home/VoluntariadoAccionesBanner';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';
import { useLang } from '@/lib/LanguageContext';

export default function Acciones2026() {
  const { lang } = useLang();
  return (
    <div className="overflow-hidden">
      <PageMeta {...getPageSeo('acciones2026', lang)} />

      {/* Hero */}
      <AccionesHero />

      {/* Acción comunitaria — La Voz del Humedal */}
      <VozDelHumedalAccionBanner />

      {/* Voluntariado */}
      <VoluntariadoAccionesBanner />

      {/* Proyectos */}
      <RescateChinampasBanner />
      <ChileChicuaroteBanner />
      <TortugaCasquitoBanner />
      <BiofiltrosBanner />
      <LaboratorioCoyoacanBanner />
      <TurismoResponsableAccionesBanner />

      <AccionesLegalesBanner />
      <CartaRamsarBanner />
      <DonacionBanner />
    </div>
  );
}