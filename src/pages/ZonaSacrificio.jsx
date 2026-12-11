import React from 'react';
import ZonaSacrificio from '@/components/investigacion/ZonaSacrificio';
import ReportajeZonaEditorial from '@/components/noticias/ReportajeZonaEditorial';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';

export default function ZonaSacrificioPage() {
  return (
    <div className="min-h-screen bg-slate-950">
      <PageMeta {...getPageSeo('zonaSacrificio', 'es')} />
      <ReportajeZonaEditorial />
      <details className="max-w-6xl mx-auto bg-slate-950 text-white border-t border-slate-700"><summary className="cursor-pointer p-6 font-bold text-lg">Consultar investigación original y archivo de evidencias</summary><ZonaSacrificio /></details>
    </div>
  );
}