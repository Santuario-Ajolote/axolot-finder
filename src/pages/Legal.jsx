import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SeoHead from '@/components/SEO/SeoHead';
import { useLang } from '@/lib/LanguageContext';
import { buildLegalSeo } from '@/lib/legalSeo';
import LegalHero from '@/components/legal/LegalHero';
import LegalHechos from '@/components/legal/LegalHechos';
import LegalMarcoJuridico from '@/components/legal/LegalMarcoJuridico';
import LegalPermisos from '@/components/legal/LegalPermisos';
import LegalHumedal from '@/components/legal/LegalHumedal';
import LegalImpactos from '@/components/legal/LegalImpactos';
import LegalReportaje from '@/components/legal/LegalReportaje';
import LegalInfografias from '@/components/legal/LegalInfografias';
import LegalTimeline from '@/components/legal/LegalTimeline';
import LegalVideo from '@/components/legal/LegalVideo';
import LegalProximosPasos from '@/components/legal/LegalProximosPasos';
import LegalAnexoEmbarcaciones from '@/components/legal/LegalAnexoEmbarcaciones';
import LegalAnexoAutoridades from '@/components/legal/LegalAnexoAutoridades';
import LegalSolicitudInformacion from '@/components/legal/LegalSolicitudInformacion';
import DemandaArcaTierra from '@/components/science/DemandaArcaTierra';
import DenunciasCIMA from '@/components/science/DenunciasCIMA';

export default function Legal() {
  const { lang } = useLang();
  const isEs = lang !== 'en';

  const seo = buildLegalSeo(isEs);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
      <SeoHead {...seo} />
      <Link to="/" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> {isEs ? 'Inicio' : 'Home'}
      </Link>
      <LegalHero isEs={isEs} />
      <LegalHechos isEs={isEs} />
      <LegalTimeline isEs={isEs} />
      <LegalMarcoJuridico isEs={isEs} />
      <LegalPermisos isEs={isEs} />
      <LegalHumedal isEs={isEs} />
      <LegalImpactos isEs={isEs} />
      <LegalReportaje isEs={isEs} />
      <LegalInfografias isEs={isEs} />
      <LegalVideo isEs={isEs} />
      <LegalProximosPasos isEs={isEs} />
      <LegalAnexoEmbarcaciones isEs={isEs} />
      <LegalAnexoAutoridades isEs={isEs} />
      <LegalSolicitudInformacion isEs={isEs} />

      <section className="mt-14 border-t border-border pt-8">
        <p className="text-xs font-bold uppercase tracking-widest text-red-700">{isEs ? 'Historial' : 'Track record'}</p>
        <h2 className="mb-4 font-heading text-2xl font-black sm:text-3xl">{isEs ? 'Siete años de defensa legal del humedal' : 'Seven years of legal defense of the wetland'}</h2>
        <div className="space-y-8">
          <DemandaArcaTierra />
          <DenunciasCIMA />
        </div>
      </section>
    </div>
  );
}