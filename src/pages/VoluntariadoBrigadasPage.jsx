import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import VoluntariadoBrigadas from '@/components/voluntariado/VoluntariadoBrigadas';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo } from '@/lib/seoConfig';
import { useLang } from '@/lib/LanguageContext';

export default function VoluntariadoBrigadasPage() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const seo = getPageSeo('voluntariadoBrigadas', lng);

  return (
    <div className="min-h-screen bg-white">
      <SeoHead {...seo} lang={lng} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
        <Link
          to="/voluntariado"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {lng === 'en' ? 'Back to Volunteering' : 'Volver a Voluntariado'}
        </Link>
      </div>
      <VoluntariadoBrigadas />
    </div>
  );
}