import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Droplets, Leaf, Users, Sprout, Microscope, Shield, Heart, Building2, MessageCircle } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo } from '@/lib/seoConfig';
import VideoEmbed from '@/components/proyectos/VideoEmbed';
import ChinampaGallery from '@/components/proyectos/ChinampaGallery';
import { RESCATE_MEDIA, RESCATE_VIDEOS, RESCATE_GALLERY, RESCATE_FLOW, RESCATE_SECTIONS } from '@/lib/rescateChinampasContent';

export default function RescateChinampas() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';

  const seo = getPageSeo('rescateChinampas', lng);

  return (
    <div className="min-h-screen bg-white">
      <SeoHead
        {...seo}
        ogImage={RESCATE_MEDIA.hero}
        ogType="article"
        lang={lng}
      />

      {/* Hero */}
      <section className="relative h-[45vh] sm:h-[60vh] overflow-hidden">
        <img src={RESCATE_MEDIA.hero} alt="Rescate de Chinampas" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/20" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 pb-8 sm:pb-12">
            <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white transition-colors mb-4">
              <ArrowLeft className="w-4 h-4" />
              {lng === 'en' ? 'Back to home' : 'Volver al inicio'}
            </Link>
            <span className="inline-block bg-emerald-500/90 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
              {lng === 'en' ? '🌿 Santuario Ajolote · San Gregorio Atlapulco, Xochimilco' : '🌿 Santuario Ajolote · San Gregorio Atlapulco, Xochimilco'}
            </span>
            <h1 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
              {lng === 'en' ? 'Axolotl Habitat Rescue' : 'Rescate del Hábitat del Ajolote'}
            </h1>
            <p className="text-base sm:text-lg text-white/80 mt-2 font-semibold">
              {lng === 'en' ? '7 Chinampas Restoration Project' : 'Proyecto Rescate de 7 Chinampas'}
            </p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg sm:text-xl text-foreground font-medium leading-relaxed mb-3">
            {lng === 'en'
              ? 'Hydrological restoration, chinampa recovery, and ecological reconnection of the San Gregorio Atlapulco wetland.'
              : 'Restauración hidrológica, recuperación de chinampas y reconexión ecológica del humedal de San Gregorio Atlapulco.'}
          </p>
          <p className="text-sm text-muted-foreground">
            {lng === 'en' ? 'Santuario Ajolote · Xochimilco, Mexico City' : 'Santuario Ajolote · Xochimilco, Ciudad de México'}
          </p>
        </div>
      </section>

      {/* Video 1 — General explanation */}
      <section className="py-8 px-4 sm:px-6 bg-emerald-50/50">
        <div className="max-w-4xl mx-auto">
          <VideoEmbed
            videoId={RESCATE_VIDEOS.general}
            title={lng === 'en' ? 'General Explanation' : 'Explicación General'}
            subtitle={lng === 'en' ? 'Discover the full scope of the restoration project' : 'Conoce el alcance completo del proyecto de restauración'}
          />
        </div>
      </section>

      {/* Content sections */}
      <section className="py-10 sm:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-12">
          {RESCATE_SECTIONS.map((s) => (
            <SectionBlock key={s.num} section={s} lng={lng} />
          ))}
        </div>
      </section>

      {/* Video 2 — Flyover */}
      <section className="py-8 px-4 sm:px-6 bg-slate-900">
        <div className="max-w-4xl mx-auto">
          <VideoEmbed
            videoId={RESCATE_VIDEOS.sobrevuelo}
            title={lng === 'en' ? 'Aerial Flyover' : 'Sobrevuelo'}
            subtitle={lng === 'en' ? 'See the restoration site from above' : 'Observa el sitio de restauración desde el aire'}
          />
        </div>
      </section>

      {/* Gallery */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground mb-2">
              {lng === 'en' ? 'Project Gallery' : 'Galería del Proyecto'}
            </h2>
            <p className="text-sm text-muted-foreground">
              {lng === 'en' ? 'Visual record of the restoration process' : 'Registro visual del proceso de restauración'}
            </p>
          </motion.div>
          <ChinampaGallery images={RESCATE_GALLERY} />
        </div>
      </section>

      {/* Support — Donations & Corporate */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-gradient-to-b from-emerald-50/50 to-white">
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
                ? 'Your help makes the restoration of the San Gregorio Atlapulco wetland possible. Donate or contact us to collaborate as a company.'
                : 'Tu ayuda hace posible la restauración del humedal de San Gregorio Atlapulco. Dona o contáctanos para colaborar como empresa.'}
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            {/* Donation card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 p-6 sm:p-8 text-center text-white shadow-xl"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-4">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-2">
                {lng === 'en' ? 'Make a Donation' : 'Haz una Donación'}
              </h3>
              <p className="text-sm text-emerald-50 leading-relaxed mb-5">
                {lng === 'en'
                  ? 'Every contribution funds chinampa restoration, canal recovery, and axolotl habitat protection.'
                  : 'Cada aportación financia la restauración de chinampas, la recuperación de canales y la protección del hábitat del ajolote.'}
              </p>
              <Link
                to="/santuario-ajolote"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-emerald-700 font-bold text-sm shadow-lg hover:scale-105 transition-transform"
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
              className="rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 p-6 sm:p-8 text-center text-white shadow-xl"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-2">
                {lng === 'en' ? 'Corporate Support' : 'Apoyo Empresarial'}
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed mb-5">
                {lng === 'en'
                  ? 'Is your company interested in supporting conservation? Contact us and let\'s build a partnership for the axolotl.'
                  : '¿Tu empresa quiere apoyar la conservación? Contáctanos y construyamos una alianza por el ajolote.'}
              </p>
              <a
                href="https://api.whatsapp.com/send/?phone=5215555031691&text=%C2%A1Hola%21+Me+interesa+apoyar+al+Proyecto+de+Rescate+de+7+Chinampas+como+empresa&type=phone_number&app_absent=0"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-green-500 hover:bg-green-400 text-white font-bold text-sm shadow-lg hover:scale-105 transition-transform"
              >
                <MessageCircle className="w-4 h-4" />
                {lng === 'en' ? 'Contact via WhatsApp' : 'Contactar por WhatsApp'}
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
    </div>
  );
}

function SectionBlock({ section, lng }) {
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
        <span className="flex-shrink-0 w-9 h-9 rounded-xl bg-emerald-100 text-emerald-700 font-heading font-bold text-sm flex items-center justify-center">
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

      {/* System chips */}
      {s.system && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 mb-4">
          <p className="text-xs font-bold text-emerald-700 uppercase tracking-wide mb-1.5">
            {lng === 'en' ? 'The system' : 'El sistema'}
          </p>
          <p className="text-sm text-emerald-800 font-medium leading-relaxed">{s.system[lng]}</p>
        </div>
      )}

      {/* Chain (section 2) */}
      {s.chain && (
        <div className="flex flex-wrap items-center gap-1.5 mb-4">
          {s.chain[lng].map((item, i) => (
            <React.Fragment key={i}>
              <span className="bg-red-50 text-red-700 text-xs font-medium px-2.5 py-1 rounded-full border border-red-100">{item}</span>
              {i < s.chain[lng].length - 1 && <span className="text-red-400 text-xs">→</span>}
            </React.Fragment>
          ))}
        </div>
      )}

      {/* Steps (section 3) */}
      {s.steps && (
        <ol className="space-y-2 mb-4">
          {s.steps[lng].map((step, i) => (
            <li key={i} className="flex items-start gap-2.5 text-sm text-foreground">
              <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-emerald-600 text-white text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      )}

      {/* Lists */}
      {s.list && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {s.list[lng].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-800 text-xs font-medium px-2.5 py-1 rounded-full border border-emerald-100">
              <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
              {item}
            </span>
          ))}
        </div>
      )}

      {/* Social list (section 14) */}
      {s.socialList && (
        <div className="flex flex-wrap gap-2 mb-4">
          {s.socialList[lng].map((item, i) => (
            <span key={i} className="bg-amber-50 text-amber-800 text-xs font-semibold px-3 py-1.5 rounded-full border border-amber-100">{item}</span>
          ))}
        </div>
      )}

      {/* Flow steps (section 15) */}
      {s.flowSteps && (
        <div className="flex flex-wrap items-center gap-1.5 mb-4">
          {s.flowSteps[lng].map((step, i) => (
            <React.Fragment key={i}>
              <span className="bg-teal-50 text-teal-800 text-xs font-bold px-3 py-1.5 rounded-full border border-teal-100">{step}</span>
              {i < s.flowSteps[lng].length - 1 && <span className="text-teal-500 text-xs">→</span>}
            </React.Fragment>
          ))}
        </div>
      )}

      {/* Flow diagram (section 8) — compact 2-col grid */}
      {s.isFlow && (
        <div className="my-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
          {RESCATE_FLOW.map((node, i) => (
            <div key={i} className="flex items-center gap-1.5 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-lg px-2.5 py-2">
              <span className="text-base">{node.icon}</span>
              <span className="text-xs font-semibold text-emerald-900 leading-tight">{node[lng]}</span>
            </div>
          ))}
        </div>
      )}

      {/* Impact (section 16) */}
      {s.impact && (
        <div className="grid sm:grid-cols-2 gap-3 mb-4">
          {[
            { key: 'ambiental', icon: Leaf, card: 'bg-emerald-50 border-emerald-200', iconText: 'text-emerald-600', titleText: 'text-emerald-800', bullet: 'text-emerald-500' },
            { key: 'agricola', icon: Sprout, card: 'bg-amber-50 border-amber-200', iconText: 'text-amber-600', titleText: 'text-amber-800', bullet: 'text-amber-500' },
            { key: 'social', icon: Users, card: 'bg-blue-50 border-blue-200', iconText: 'text-blue-600', titleText: 'text-blue-800', bullet: 'text-blue-500' },
            { key: 'conservacion', icon: Shield, card: 'bg-teal-50 border-teal-200', iconText: 'text-teal-600', titleText: 'text-teal-800', bullet: 'text-teal-500' },
          ].map(({ key, icon: Icon, card, iconText, titleText, bullet }) => (
            <div key={key} className={`${card} border rounded-xl p-4`}>
              <div className="flex items-center gap-2 mb-2">
                <Icon className={`w-4 h-4 ${iconText}`} />
                <h4 className={`text-sm font-bold ${titleText} capitalize`}>
                  {lng === 'en'
                    ? { ambiental: 'Environmental', agricola: 'Agricultural', social: 'Social', conservacion: 'Conservation' }[key]
                    : { ambiental: 'Ambientales', agricola: 'Agrícolas', social: 'Sociales', conservacion: 'Conservación' }[key]}
                </h4>
              </div>
              <ul className="space-y-1">
                {s.impact[key][lng].map((item, i) => (
                  <li key={i} className="text-xs text-muted-foreground flex items-start gap-1.5">
                    <span className={`${bullet} mt-0.5`}>•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Pillars (section 17) */}
      {s.pillars && (
        <div className="flex flex-wrap gap-2 mb-4">
          {s.pillars[lng].map((pillar, i) => (
            <span key={i} className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">{pillar}</span>
          ))}
        </div>
      )}

      {/* Media (image) */}
      {s.media && (
        <figure className="mt-4">
          <div className="rounded-2xl overflow-hidden shadow-lg max-w-2xl mx-auto">
            <img src={s.media} alt={s.mediaCaption?.[lng] || s.title[lng]} className="w-full max-h-[340px] object-cover" />
          </div>
          {s.mediaCaption && (
            <figcaption className="text-xs text-muted-foreground mt-2 text-center italic">{s.mediaCaption[lng]}</figcaption>
          )}
        </figure>
      )}
    </motion.div>
  );
}