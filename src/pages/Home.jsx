import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, MapPin, Dna, Users, Shield, Triangle, BarChart3, Plus, Instagram, Youtube, Linkedin, Globe, Leaf, Heart } from 'lucide-react';

const TikTokIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z"/>
  </svg>
);
import { useLang } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

import ConservationBadges from '@/components/home/ConservationBadges';
import ReportajeDrenajes from '@/components/reportajes/ReportajeDrenajes';
import ZonaSacrificioBanner from '@/components/investigacion/ZonaSacrificioBanner';
import HomeExtinctionClock from '@/components/home/HomeExtinctionClock';
import WildSightingReport from '@/components/home/WildSightingReport';
import ContaminacionSanGregorioBanner from '@/components/home/ContaminacionSanGregorioBanner';
import InformeColorimetriaBanner from '@/components/home/InformeColorimetriaBanner';
import SalsaChicuaroteBanner from '@/components/home/SalsaChicuaroteBanner';
import MonitoreoAtencoBanner from '@/components/monitoreo-atenco/MonitoreoAtencoBanner';
import CempasuchilBanner from '@/components/home/CempasuchilBanner';
import AbogadoANPBanner from '@/components/home/AbogadoANPBanner';
import TurismoResponsableBanner from '@/components/home/TurismoResponsableBanner';
import TurismoNayaritBanner from '@/components/home/TurismoNayaritBanner';
import SocialLinks from '@/components/SEO/SocialLinks';
import CommunityFollowBanner from '@/components/home/CommunityFollowBanner';
import DonacionBanner from '@/components/home/DonacionBanner';
import DonationButton from '@/components/donations/DonationButton';
import CartaRamsarBanner from '@/components/home/CartaRamsarBanner';
import SosBanner from '@/components/sos/SosBanner';
import VozDelHumedalBanner from '@/components/home/VozDelHumedalBanner';
import InstagramFeed from '@/components/home/InstagramFeed';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

export default function Home() {
  const { lang } = useLang();

  const { data: rawSightings = [] } = useQuery({
    queryKey: ['home-sightings'],
    queryFn: () => base44.entities.Sighting.list('-date_observed', 100),
  });

  const sightings = rawSightings.map(s => s.data || s);

  return (
    <div className="overflow-hidden [&>section]:mx-auto [&>section]:max-w-7xl [&>section]:px-3 sm:[&>section]:px-6 lg:[&>section]:px-8 [&>section>.max-w-5xl]:max-w-none">
      <PageMeta {...getPageSeo('home', lang)} />

      <section aria-labelledby="conservation-title" className="mx-auto max-w-7xl px-3 py-4 sm:px-6 lg:px-8">
        <div className="relative isolate rounded-3xl bg-[#073c38] text-white shadow-lg">
          <div aria-hidden="true" className="absolute inset-0 -z-10 rounded-3xl bg-cover bg-center"
            style={{ backgroundImage: 'linear-gradient(100deg, rgba(4,43,39,.96), rgba(4,43,39,.86)), url(https://media.base44.com/images/public/6a0001949163ade945a0c48b/165dbce81_canaldelossabinos.jpeg)' }} />
          <header className="mx-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/25 py-4 sm:mx-8">
            <span className="text-xs font-semibold uppercase tracking-widest">Xochimilco</span>
            <i className="font-serif text-sm text-emerald-100">Ambystoma mexicanum</i>
          </header>
          <div className="grid items-center gap-5 px-5 py-4 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-8 lg:py-5">
            <div>
              <h1 id="conservation-title" className="font-heading text-[clamp(3rem,7vw,5.5rem)] font-extrabold leading-[0.98] tracking-tight text-yellow-300"><Triangle aria-hidden="true" className="mr-2 inline-block h-[0.4em] w-[0.4em] fill-red-500 align-middle text-red-500" />{lang === 'es' ? 'Alerta de Extinción' : 'Extinction Alert'}</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-emerald-50 sm:text-xl">{lang === 'es'
                ? 'El ajolote silvestre de Xochimilco está en peligro de desaparecer de estos canales. El 20 de noviembre medimos el oxígeno disuelto en siete puntos de Atenco: en los siete, el equipo marcó cero. Urge proteger los refugios donde todavía vive el ajolote.'
                : 'Xochimilco’s wild axolotl is at risk of disappearing from these canals. On November 20, we measured dissolved oxygen at seven sites in Atenco. Our instrument read zero at every one. The refuges where wild axolotls still live need urgent protection.'}</p>
              <div className="my-4 grid grid-cols-2 items-stretch gap-2 sm:grid-cols-3">
                <DonationButton label={lang === 'es' ? 'Ayuda a la lucha' : 'Help the fight'}
                  className="col-span-2 h-auto min-h-12 whitespace-normal rounded-full border-2 border-amber-200 bg-amber-300 px-2 py-2 text-base font-extrabold leading-tight text-amber-950 shadow-[0_3px_0_#925e12] hover:bg-amber-200 focus-visible:ring-white sm:col-span-1 [&_svg]:fill-current" />
                <Link to="/sightings" className="inline-flex min-h-12 items-center justify-center gap-1 rounded-xl bg-emerald-50 px-2 py-2 text-center text-sm font-bold leading-tight text-emerald-950 hover:bg-white focus-visible:outline">{t(lang, 'hero_btn_register')} <ArrowRight className="h-4 w-4 shrink-0" /></Link>
                <Link to="/reporte-incidencia" className="inline-flex min-h-12 items-center justify-center gap-1 rounded-full border-2 border-rose-200 bg-rose-100 px-2 py-2 text-center text-sm font-bold leading-tight text-rose-950 hover:bg-rose-50 focus-visible:outline"><Shield className="h-4 w-4 shrink-0" />{t(lang, 'nav_report')}</Link>
              </div>
              <ConservationBadges dark />
            </div>
            <div className="min-w-0 rounded-2xl border-2 border-yellow-300 bg-[#35090d] p-4 shadow-xl ring-4 ring-yellow-300/20 sm:p-6 [&>div]:border-0 [&>div]:pl-0">
              <HomeExtinctionClock />
            </div>
          </div>
        </div>
      </section>

      {/* ═══ LA VOZ DEL HUMEDAL — Portada editorial ═══ */}
      <section aria-labelledby="salud-comunitaria" className="pb-4">
        <div className="grid overflow-hidden rounded-2xl border border-emerald-200 bg-[#f2f8ee] text-[#113c32] grid-cols-[minmax(0,1fr)_28%] sm:grid-cols-[minmax(0,1fr)_24%]">
          <div className="p-3 sm:px-5 sm:py-3">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">{lang === 'es' ? 'Encuesta comunitaria · Xochimilco' : 'Community survey · Xochimilco'}</p>
            <h2 id="salud-comunitaria" className="mt-1 font-heading text-xl font-extrabold leading-tight sm:text-2xl">{lang === 'es' ? '¿Cómo está tu salud en el humedal?' : 'How is your health in the wetland?'}</h2>
            <p className="mt-1 max-w-2xl text-sm leading-snug">{lang === 'es'
              ? 'Ante la contaminación de los canales, conocer qué síntomas se repiten en cada zona nos ayuda a solicitar atención médica y análisis del agua.'
              : 'As pollution affects the canals, tracking recurring symptoms by area helps us request medical care and water testing.'}</p>
            <Link to="/salud-del-humedal" className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-3 rounded-xl bg-emerald-800 px-3 py-2 text-sm font-bold text-white hover:bg-emerald-900 focus-visible:outline focus-visible:outline-offset-2 sm:w-auto">{lang === 'es' ? 'Responder la encuesta' : 'Take the survey'} <ArrowRight aria-hidden="true" size={18}/></Link>
          </div>
          <div className="relative overflow-hidden bg-emerald-950">
            <img alt={lang === 'es' ? 'Pez muerto flotando en un canal de Atenco' : 'Dead fish floating in an Atenco canal'} className="absolute inset-0 h-full w-full object-cover" src="https://media.base44.com/images/public/6a0001949163ade945a0c48b/fbccd93d3_pescadomuerto2026.JPG"/>
            <div aria-hidden="true" className="absolute left-2 top-2 grid h-8 w-8 place-items-center rounded-xl bg-white shadow-lg"><Plus className="h-6 w-6 text-green-700" strokeWidth={6} strokeLinecap="square"/></div>
          </div>
        </div>
      </section>
      <SosBanner showCount />
      <VozDelHumedalBanner />


      {/* Proyectos 2026 — Santuario Ajolote (reubicado a Quiénes Somos) */}

      {/* ═══ SUPER AGENTE — Abogado del ANP de Xochimilco ═══ */}
      <AbogadoANPBanner lang={lang} />

      {/* ═══ CAMPAÑA — Salsa de Chile Chicuarote: compra una botella, salva el humedal ═══ */}
      <SalsaChicuaroteBanner lang={lang} />

      {/* ═══ INVESTIGACIÓN DE TEMPORADA — Cempasúchil: Biopiratería y Soberanía Genética ═══ */}
      <CempasuchilBanner />

      {/* ═══ MONITOREO DE CONTAMINANTES — 4 Puntos · Drenaje Atenco 2024-2026 ═══ */}
      <MonitoreoAtencoBanner />

      {/* ═══ NUEVO INFORME CIENTÍFICO — Tamizaje Colorimétrico 2024-2026 ═══ */}
      <InformeColorimetriaBanner />

      {/* ═══ NOTA DE IMPORTANCIA CRÍTICA — Avistamiento de Ajolote Silvestre ═══ */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-6 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">Nota de Importancia Crítica · Avistamiento Silvestre Confirmado</span>
          </div>
          <WildSightingReport />
        </div>
      </section>

      {/* NOTA PRINCIPAL — Reportaje Alcantarillas y Drenajes */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-6 bg-red-600 rounded-full" />
            <span className="text-xs font-bold uppercase tracking-widest text-red-700">Investigación Principal — Santuario Ajolote</span>
          </div>
          <ReportajeDrenajes compact={true} />
        </div>
      </section>

      {/* Investigación Especial — Zona de Sacrificio */}
      <section className="py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-6 bg-amber-500 rounded-full" />
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700">Investigación Especial · Ecología de la Injusticia</span>
          </div>
          <ZonaSacrificioBanner />
        </div>
      </section>

      {/* Banner Carta a Ramsar */}
      <CartaRamsarBanner />

      {/* Banner Turismo Responsable Xochimilco */}
      <TurismoResponsableBanner />

      {/* Banner Turismo Responsable Nayarit */}
      <TurismoNayaritBanner lang={lang} />

      {/* ═══ DONACIONES — Ayúdanos a continuar la lucha por el ajolote ═══ */}
      <DonacionBanner />

      {/* Feed de Instagram */}
      <InstagramFeed />

      {/* Banner Únete a la Comunidad */}
      <CommunityFollowBanner />


    </div>
  );
}