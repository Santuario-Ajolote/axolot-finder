import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLang } from '@/lib/LanguageContext';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo } from '@/lib/seoConfig';
import TurismoHero from '@/components/turismo/TurismoHero';
import TurismoMission from '@/components/turismo/TurismoMission';
import TurismoToursGrid from '@/components/turismo/TurismoToursGrid';
import TurismoVideo from '@/components/turismo/TurismoVideo';
import TurismoCooperativas from '@/components/turismo/TurismoCooperativas';
import TurismoCTA from '@/components/turismo/TurismoCTA';
import NavidadBanner from '@/components/turismo/NavidadBanner';
import { IMAGES } from '@/lib/turismoContent';

export default function TurismoResponsable() {
  const { lang } = useLang();

  const seo = getPageSeo('turismoResponsable', lang);
  if (seo.schema) {
    seo.schema.image = IMAGES.hero;
    seo.schema.availableLanguage = ['Spanish', 'English', 'French'];
    seo.schema.isAccessibleForFree = false;
    seo.schema.publicAccess = true;
    seo.schema.openingHoursSpecification = {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '05:00',
      closes: '19:00',
    };
  }

  return (
    <div className="min-h-screen bg-background">
      <SeoHead {...seo} ogImage={IMAGES.hero} />

      {/* Back button */}
      <div className="sticky top-16 z-40 backdrop-blur-lg bg-background/80 border-b border-emerald-200/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              {lang === 'es' ? 'Volver' : 'Back'}
            </Button>
          </Link>
          <h1 className="font-heading text-lg font-bold text-emerald-700 dark:text-emerald-400">
            {lang === 'es' ? 'Turismo Responsable' : 'Responsible Tourism'}
          </h1>
          <div className="w-16" />
        </div>
      </div>

      <TurismoHero />
      <NavidadBanner />
      <TurismoToursGrid />
      <TurismoVideo />
      <TurismoMission />
      <TurismoCooperativas />
      <TurismoCTA />
    </div>
  );
}