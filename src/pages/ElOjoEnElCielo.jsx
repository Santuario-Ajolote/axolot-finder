import React from 'react';
import { useTranslation } from 'react-i18next';
import SeoHead from '@/components/SEO/SeoHead';
import OjoHidrologia from '@/components/noticias/ojo/OjoHidrologia';
import OjoBordeUrbano from '@/components/noticias/ojo/OjoBordeUrbano';
import OjoAlarma, { OjoMediciones, OjoTesisPerimetro } from '@/components/noticias/ojo/OjoAlarma';
import OjoSatellitePanel from '@/components/noticias/ojo/OjoSatellitePanel';
import OjoComparador from '@/components/noticias/ojo/OjoComparador';
import OjoPlanesComparados from '@/components/noticias/ojo/OjoPlanesComparados';
import OjoZonificacion from '@/components/noticias/ojo/OjoZonificacion';
import OjoReportajeLargo from '@/components/noticias/ojo/OjoReportajeLargo';
import OjoEvidencia from '@/components/noticias/ojo/OjoEvidencia';
import OjoArchivo from '@/components/noticias/ojo/OjoArchivo';
import OjoMetodo from '@/components/noticias/ojo/OjoMetodo';

const CANONICAL = 'https://axolotfinder.org/satelite';

export default function ElOjoEnElCielo() {
  const { i18n } = useTranslation();
  const lang = i18n?.language?.startsWith('en') ? 'en' : 'es';

  return (
    <div className="min-h-screen bg-[#18110d] text-slate-900">
      <SeoHead
        title="Estamos perdiendo el humedal | Satélite Xochimilco"
        description="Reportaje satelital sobre la pérdida del humedal de Xochimilco, la expansión urbana y el cambio del perímetro protegido. Con mediciones, mapas de PAOT y expediente El Ranchito."
        keywords="Xochimilco, satélite, monitoreo satelital, San Gregorio Atlapulco, Laguna de San Gregorio, Parque Ecológico Xochimilco, Atenco, PAOT, Sentinel, Landsat, subsidencia, agua y vegetación"
        canonical={CANONICAL}
        ogType="article"
        lang={lang}
        geo={{ region: 'MX-CMX', placename: 'Xochimilco, Ciudad de México', position: '19.2740;-99.0938' }}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: 'Estamos perdiendo el humedal: reportaje satelital de Xochimilco',
          description: 'Reportaje satelital sobre la pérdida del humedal de Xochimilco, la expansión urbana y el cambio del perímetro protegido, con mediciones, mapas de PAOT y expediente El Ranchito.',
          inLanguage: 'es-MX',
          mainEntityOfPage: CANONICAL,
          author: { '@type': 'Organization', name: 'La Voz del Humedal · Santuario Ajolote' },
          publisher: { '@type': 'Organization', name: 'Santuario Ajolote · CIMA A.C.', url: 'https://axolotfinder.org/cima' },
          contentLocation: {
            '@type': 'Place',
            name: 'Xochimilco, Ciudad de México',
            geo: { '@type': 'GeoCoordinates', latitude: 19.274, longitude: -99.0938 },
          },
        }}
      />
      <main className="mx-auto w-full max-w-7xl space-y-7 px-4 py-5 sm:px-6 lg:px-8">
        <OjoAlarma />
        <OjoBordeUrbano />
        <section className="rounded-2xl border border-orange-200/25 bg-[#251912] p-4 text-[#fff1db] sm:p-6" aria-labelledby="recorrido-documental">
          <h2 id="recorrido-documental" className="font-heading text-2xl font-black">Cómo se construyó esta investigación</h2>
          <p className="mt-2 max-w-4xl text-sm leading-relaxed">La comparación satelital muestra cómo cambia el paisaje. Las mediciones históricas estiman pérdida de cobertura y expansión urbana. Los decretos establecen cuánto cambió el perímetro legal, y los expedientes permiten seguir denuncias concretas. Cada fuente responde una pregunta distinta.</p>
          <nav aria-label="Capítulos del reportaje" className="mt-3 flex flex-wrap gap-2 text-sm font-bold text-orange-200">
            {[['mediciones','La pérdida en cifras'],['perimetros','El recorte legal'],['tesis-perimetro','La próxima revisión del ANP'],['zonificacion','Zonificación'],['hidrologia','Rutas del agua']].map(([id,label]) => <a key={id} href={'#' + id} className="rounded-full border border-orange-200/40 px-3 py-1.5 hover:bg-orange-100/15">{label}</a>)}
          </nav>
        </section>
        <OjoMediciones />
        <OjoPlanesComparados />
        <OjoTesisPerimetro />
        <OjoZonificacion />
        <OjoHidrologia />
        <details className="rounded-2xl border border-emerald-200/25 bg-[#101d17] p-4">
          <summary className="cursor-pointer font-bold text-emerald-100">Comparador avanzado por sensor y fecha</summary>
          <div className="mt-4"><OjoComparador /></div>
        </details>
        <details className="rounded-2xl border border-emerald-200/25 bg-[#101d17] p-4">
          <summary className="cursor-pointer font-bold text-emerald-100">Archivo de fuentes, metodología y antecedentes sobre el agua</summary>
          <div className="mt-4 space-y-5">
            <OjoSatellitePanel />
            <OjoReportajeLargo />
            <OjoEvidencia />
            <OjoArchivo />
            <OjoMetodo />
          </div>
        </details>
        <footer className="border-t border-slate-700 py-5 text-xs leading-relaxed text-slate-400">
          La Voz del Humedal · Proyecto satelital comunitario de Santuario Ajolote A.C. / CIMA A.C..
        </footer>
      </main>
    </div>
  );
}