import React from 'react';
import WhoWeAreHero from '@/components/quienes-somos/WhoWeAreHero';
import QuienesSomosLogos from '@/components/quienes-somos/QuienesSomosLogos';
import WhoWeAreStory from '@/components/quienes-somos/WhoWeAreStory';
import WhoWeAreWork from '@/components/quienes-somos/WhoWeAreWork';
import WhoWeAreWhy from '@/components/quienes-somos/WhoWeAreWhy';
import WhoWeAreGuardian from '@/components/quienes-somos/WhoWeAreGuardian';
import WhoWeAreJoin from '@/components/quienes-somos/WhoWeAreJoin';
import ProyectosBanner from '@/components/home/ProyectosBanner';
import SeoHead from '@/components/SEO/SeoHead';
import { useLang } from '@/lib/LanguageContext';
import { getPageSeo } from '@/lib/seoConfig';

export default function QuienesSomos() {
  const { lang } = useLang();
  const isEs = lang === 'es';
  const seo = getPageSeo('quienesSomos', lang);

  // Enriquecer schema con datos institucionales
  if (seo.schema) {
    seo.schema.alternateName = 'Santuario Ajolote · CIMA Asociación Civil';
    seo.schema.foundingDate = '2019';
    seo.schema.knowsAbout = [
      'Ambystoma mexicanum conservation',
      'Xochimilco wetland restoration',
      'biofilters and artificial wetlands',
      'chinampa recovery',
      'environmental legal defense',
      'community-based conservation',
      'bioremediation',
    ];
  }

  return (
    <div className="overflow-hidden">
      <SeoHead {...seo} lang={lang} />
      <QuienesSomosLogos />
      <WhoWeAreHero />
      <WhoWeAreStory />
      <WhoWeAreWork />
      <WhoWeAreWhy />
      <WhoWeAreGuardian />
      <WhoWeAreJoin />
      <ProyectosBanner />
    </div>
  );
}