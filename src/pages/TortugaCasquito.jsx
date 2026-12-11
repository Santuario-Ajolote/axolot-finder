import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Heart, Building2, MessageCircle, ShieldAlert, Microscope, Quote } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo } from '@/lib/seoConfig';
import ChinampaGallery from '@/components/proyectos/ChinampaGallery';
import DraGraciaCVModal from '@/components/proyectos/DraGraciaCVModal';
import DraGraciaSection from '@/components/proyectos/DraGraciaSection';
import { TORTUGA_MEDIA, TORTUGA_GALLERY, TORTUGA_MODEL, TORTUGA_LINES, TORTUGA_SECTIONS } from '@/lib/tortugaCasquitoContent';

export default function TortugaCasquito() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const [cvOpen, setCvOpen] = React.useState(false);

  const seo = getPageSeo('tortugaCasquito', lng);

  return (
    <div className="min-h-screen bg-white">
      <SeoHead {...seo} ogImage={TORTUGA_MEDIA.hero} ogType="article" lang={lng} />

      {/* Hero */}
      <section className="relative h-[45vh] sm:h-[55vh] overflow-hidden">
        <img src={TORTUGA_MEDIA.hero} alt="Tortuga Casquito de Xochimilco" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/20" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 pb-8 sm:pb-12">
            <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white transition-colors mb-4">
              <ArrowLeft className="w-4 h-4" />
              {lng === 'en' ? 'Back to home' : 'Volver al inicio'}
            </Link>
            <span className="inline-flex items-center gap-1 bg-teal-600/90 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
              <Microscope className="w-3 h-3" />
              {lng === 'en' ? 'Santuario Ajolote · Xochimilco, CDMX' : 'Santuario Ajolote · Xochimilco, CDMX'}
            </span>
            <h1 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
              {lng === 'en' ? 'Helmeted Turtle Refuge of Xochimilco' : 'Refugio de la Tortuga Casquito de Xochimilco'}
            </h1>
            <p className="text-base sm:text-lg text-white/80 mt-2 font-semibold">
              {lng === 'en' ? 'Conservation genetics, scientific research, habitat restoration & citizen protection' : 'Conservación genética, investigación científica, restauración de hábitat y participación comunitaria'}
            </p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-teal-50 text-teal-700 text-xs font-bold px-3 py-1 rounded-full mb-4 border border-teal-100">
            <Microscope className="w-3.5 h-3.5" />
            {lng === 'en' ? 'Species: Kinosternon hirtipes hirtipes' : 'Especie: Kinosternon hirtipes hirtipes'}
          </div>
          <p className="text-lg sm:text-xl text-foreground font-medium leading-relaxed mb-3">
            {lng === 'en'
              ? 'Conservation begins with understanding — we must study this species before it disappears.'
              : 'La conservación comienza por conocer — debemos estudiar esta especie antes de que desaparezca.'}
          </p>
          <p className="text-sm text-muted-foreground">
            {lng === 'en' ? 'Santuario Ajolote · CIMA A.C. · Xochimilco, Mexico City' : 'Santuario Ajolote · CIMA A.C. · Xochimilco, Ciudad de México'}
          </p>
        </div>
      </section>

      {/* Content sections */}
      <section className="py-6 sm:py-10 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-10">
          {TORTUGA_SECTIONS.map((s) => (
            <SectionBlock key={s.num} section={s} lng={lng} setCvOpen={setCvOpen} />
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-teal-50/30">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground mb-2">
              {lng === 'en' ? 'Research Gallery' : 'Galería de Investigación'}
            </h2>
            <p className="text-sm text-muted-foreground">
              {lng === 'en' ? 'Fieldwork with Kinosternon hirtipes hirtipes in Xochimilco' : 'Trabajo de campo con Kinosternon hirtipes hirtipes en Xochimilco'}
            </p>
          </motion.div>
          <ChinampaGallery images={TORTUGA_GALLERY} contain />
        </div>
      </section>

      {/* Support — Donations, Corporate & SEMARNAT */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-gradient-to-b from-teal-50/50 to-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground mb-2">
              {lng === 'en' ? 'Support This Project' : 'Apoya Este Proyecto'}
            </h2>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              {lng === 'en'
                ? 'Your support makes the conservation of the helmeted turtle of Xochimilco possible.'
                : 'Tu apoyo hace posible la conservación de la tortuga casquito de Xochimilco.'}
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-4 sm:gap-5">
            {/* Donation card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-gradient-to-br from-teal-600 to-emerald-700 p-5 sm:p-6 text-center text-white shadow-xl"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-3">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-heading text-lg font-bold mb-2">
                {lng === 'en' ? 'Voluntary Donation' : 'Donación Voluntaria'}
              </h3>
              <p className="text-xs text-teal-50 leading-relaxed mb-4">
                {lng === 'en'
                  ? 'Funds genetic research, habitat restoration, and specimen monitoring.'
                  : 'Financia la investigación genética, restauración de hábitat y monitoreo de ejemplares.'}
              </p>
              <Link
                to="/santuario-ajolote"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-teal-700 font-bold text-sm shadow-lg hover:scale-105 transition-transform"
              >
                <Heart className="w-4 h-4" />
                {lng === 'en' ? 'Donate now' : 'Donar ahora'}
              </Link>
            </motion.div>

            {/* Corporate card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-5 sm:p-6 text-center text-white shadow-xl"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-3">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-heading text-lg font-bold mb-2">
                {lng === 'en' ? 'Corporate Support' : 'Apoyo Empresarial'}
              </h3>
              <p className="text-xs text-slate-200 leading-relaxed mb-4">
                {lng === 'en'
                  ? 'Is your company interested in biodiversity and conservation science? Contact us.'
                  : '¿Tu empresa quiere apoyar la biodiversidad y la ciencia de conservación? Contáctanos.'}
              </p>
              <a
                href="https://api.whatsapp.com/send/?phone=5215555031691&text=%C2%A1Hola%21+Me+interesa+apoyar+al+Refugio+de+la+Tortuga+Casquito+como+empresa&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-green-500 hover:bg-green-400 text-white font-bold text-sm shadow-lg hover:scale-105 transition-transform"
              >
                <MessageCircle className="w-4 h-4" />
                {lng === 'en' ? 'Contact via WhatsApp' : 'Contactar por WhatsApp'}
              </a>
            </motion.div>

            {/* SEMARNAT denunciation card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl bg-gradient-to-br from-amber-600 to-red-700 p-5 sm:p-6 text-center text-white shadow-xl"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-3">
                <ShieldAlert className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-heading text-lg font-bold mb-2">
                {lng === 'en' ? 'Report Illegal Trade' : 'Denuncia SEMARNAT'}
              </h3>
              <p className="text-xs text-amber-50 leading-relaxed mb-4">
                {lng === 'en'
                  ? 'Report the sale, capture, or possession of helmeted turtles. Citizen surveillance against illegal trade.'
                  : 'Reporta venta, captura o posesión de tortugas casquito. Vigilancia ciudadana contra el comercio ilegal.'}
              </p>
              <a
                href="https://www.gob.mx/semarnat/articulos/denuncia-ciudadana"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-amber-700 font-bold text-sm shadow-lg hover:scale-105 transition-transform"
              >
                <ShieldAlert className="w-4 h-4" />
                {lng === 'en' ? 'Report now' : 'Denunciar ahora'}
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Back link */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-12">
        <div className="pt-8 border-t border-border/50">
          <Link to="/" className="inline-flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors">
            <ArrowRight className="w-4 h-4 rotate-180" />
            {lng === 'en' ? 'Back to all projects' : 'Volver a todos los proyectos'}
          </Link>
        </div>
      </div>

      {/* Dra. Gracia CV Modal */}
      <DraGraciaCVModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}

function SectionBlock({ section, lng, setCvOpen }) {
  const s = section;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Section header */}
      <div className="flex items-center gap-3 mb-4">
        <span className="flex-shrink-0 w-9 h-9 rounded-xl bg-teal-100 text-teal-700 font-heading font-bold text-sm flex items-center justify-center">
          {s.num}
        </span>
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground leading-tight">
          {s.title[lng]}
        </h2>
      </div>

      {/* Body text */}
      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed whitespace-pre-line mb-4">
        {s.body[lng]}
      </p>

      {/* Quote */}
      {s.quote && (
        <blockquote className="relative bg-teal-50 border-l-4 border-teal-500 rounded-r-xl px-5 py-4 my-5">
          <Quote className="w-5 h-5 text-teal-400 mb-2" />
          <p className="text-sm sm:text-base text-foreground italic font-medium leading-relaxed">
            {s.quote[lng]}
          </p>
        </blockquote>
      )}

      {/* Model diagram */}
      {s.isModel && (
        <div className="my-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
          {TORTUGA_MODEL.map((node, i) => (
            <div key={i} className="flex items-center gap-1.5 bg-gradient-to-r from-teal-50 to-emerald-50 border border-teal-200 rounded-lg px-2.5 py-2">
              <span className="text-base">{node.icon}</span>
              <span className="text-xs font-semibold text-teal-900 leading-tight">{node[lng]}</span>
            </div>
          ))}
        </div>
      )}

      {/* Lines (6 work lines) */}
      {s.isLines && (
        <div className="my-4 grid sm:grid-cols-2 gap-3">
          {TORTUGA_LINES.map((line) => (
            <div key={line.num} className="flex items-start gap-3 bg-teal-50/50 border border-teal-100 rounded-xl px-3 py-3">
              <span className="text-xl flex-shrink-0">{line.icon}</span>
              <div>
                <p className="text-sm font-bold text-teal-800">{line.num}. {line[lng]}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{line.desc[lng]}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Dra. Gracia special section */}
      {s.isDraSection && (
        <DraGraciaSection lng={lng} setCvOpen={setCvOpen} />
      )}

      {/* Media Pair (two vertical photos) */}
      {s.mediaPair && (
        <figure className="mt-4">
          <div className="grid grid-cols-2 gap-2 max-w-xl mx-auto">
            {s.mediaPair.map((url, i) => (
              <div key={i} className="relative aspect-[3/4] overflow-hidden rounded-xl bg-muted">
                <img src={url} alt={`${s.title[lng]} ${i + 1}`} className="w-full h-full object-contain" />
              </div>
            ))}
          </div>
          {s.mediaCaption && (
            <figcaption className="text-xs text-muted-foreground mt-2 text-center italic">{s.mediaCaption[lng]}</figcaption>
          )}
        </figure>
      )}
    </motion.div>
  );
}