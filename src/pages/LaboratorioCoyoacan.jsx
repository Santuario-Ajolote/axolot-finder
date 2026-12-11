import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Leaf, Users, Sprout, Microscope, Shield, Heart, Building2, MessageCircle, Dna, FlaskConical } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo } from '@/lib/seoConfig';
import { LAB_MEDIA, LAB_GENETIC_LINES, LAB_COLLABORATORS, LAB_SECTIONS } from '@/lib/laboratorioCoyoacanContent';

export default function LaboratorioCoyoacan() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';

  const seo = getPageSeo('laboratorioCoyoacan', lng);

  return (
    <div className="min-h-screen bg-white">
      <SeoHead {...seo} ogImage={LAB_MEDIA.hero} ogType="article" lang={lng} />

      {/* Hero */}
      <section className="relative h-[50vh] sm:h-[60vh] overflow-hidden">
        <img src={LAB_MEDIA.hero} alt="Laboratorio de Reproducción Coyoacán" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/20" />
        <div className="absolute inset-0 flex items-end">
          <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 pb-8 sm:pb-12">
            <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white transition-colors mb-4">
              <ArrowLeft className="w-4 h-4" />
              {lng === 'en' ? 'Back to home' : 'Volver al inicio'}
            </Link>
            <span className="inline-flex items-center gap-1 bg-violet-600/90 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
              <FlaskConical className="w-3 h-3" />
              {lng === 'en' ? 'Coyoacán Lab → Xochimilco Cooperatives' : 'Laboratorio Coyoacán → Cooperativas Xochimilco'}
            </span>
            <h1 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
              {lng === 'en' ? 'Conservation & Axolotl Sanctuaries' : 'Conservación y Creación de Ajolotarios'}
            </h1>
            <p className="text-base sm:text-lg text-white/80 mt-2 font-semibold">
              {lng === 'en' ? 'From our laboratory in Coyoacán to our community cooperatives in Xochimilco' : 'Del laboratorio en Coyoacán a nuestras cooperativas comunitarias en Xochimilco'}
            </p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-700 text-xs font-bold px-3 py-1 rounded-full mb-4 border border-violet-100">
            <Dna className="w-3.5 h-3.5" />
            {lng === 'en' ? 'Genetic Conservation · Community Economy · Science' : 'Conservación Genética · Economía Comunitaria · Ciencia'}
          </div>
          <p className="text-lg sm:text-xl text-foreground font-medium leading-relaxed mb-3">
            {lng === 'en'
              ? 'From the reproduction laboratory in Coyoacán to the expansion of our community cooperatives in Xochimilco — conserving the genetic diversity of the Mexican axolotl with science, community, and circular economy.'
              : 'Del laboratorio de reproducción en Coyoacán a la expansión de nuestras cooperativas comunitarias en Xochimilco — conservando la diversidad genética del ajolote mexicano con ciencia, comunidad y economía circular.'}
          </p>
          <p className="text-sm text-muted-foreground">
            {lng === 'en' ? 'Santuario Ajolote · CIMA A.C. · Coyoacán → Xochimilco, Mexico City' : 'Santuario Ajolote · CIMA A.C. · Coyoacán → Xochimilco, Ciudad de México'}
          </p>
        </div>
      </section>

      {/* Content sections */}
      <section className="py-6 sm:py-10 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto space-y-10">
          {LAB_SECTIONS.map((s) => (
            <SectionBlock key={s.num} section={s} lng={lng} />
          ))}
        </div>
      </section>

      {/* Support — Donations & Corporate */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-gradient-to-b from-violet-50/50 to-white">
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
                ? 'Your help makes genetic conservation of the Mexican axolotl possible. Donate or contact us to collaborate as a company.'
                : 'Tu ayuda hace posible la conservación genética del ajolote mexicano. Dona o contáctanos para colaborar como empresa.'}
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
            {/* Donation card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-gradient-to-br from-violet-600 to-purple-700 p-6 sm:p-8 text-center text-white shadow-xl"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-4">
                <Heart className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-heading text-xl font-bold mb-2">
                {lng === 'en' ? 'Make a Donation' : 'Haz una Donación'}
              </h3>
              <p className="text-sm text-violet-50 leading-relaxed mb-5">
                {lng === 'en'
                  ? 'Every contribution funds genetic conservation, specimen care, and axolotl habitat protection.'
                  : 'Cada aportación financia la conservación genética, el cuidado de ejemplares y la protección del hábitat del ajolote.'}
              </p>
              <Link
                to="/santuario-ajolote"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-violet-700 font-bold text-sm shadow-lg hover:scale-105 transition-transform"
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
                  ? 'Is your company interested in supporting genetic conservation and axolotl research? Contact us.'
                  : '¿Tu empresa quiere apoyar la conservación genética y la investigación del ajolote? Contáctanos.'}
              </p>
              <a
                href="https://api.whatsapp.com/send/?phone=5215555031691&text=%C2%A1Hola%21+Me+interesa+apoyar+al+Laboratorio+de+Reproduccion+y+Conservacion+Genetica+como+empresa&type=phone_number&app_absent=0"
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
        <span className="flex-shrink-0 w-9 h-9 rounded-xl bg-violet-100 text-violet-700 font-heading font-bold text-sm flex items-center justify-center">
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

      {/* Lists */}
      {s.list && (
        <div className="flex flex-col gap-2 mb-4">
          {s.list[lng].map((item, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-foreground bg-violet-50/50 border border-violet-100 rounded-lg px-3 py-2">
              <CheckCircle2 className="w-4 h-4 text-violet-600 flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      )}

      {/* Genetic lines */}
      {s.isGeneticLines && (
        <div className="grid sm:grid-cols-2 gap-3 mb-4">
          {LAB_GENETIC_LINES.map((line, i) => (
            <div key={i} className="bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-200 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xl">{line.icon}</span>
                <h4 className="text-sm font-bold text-violet-800">{line[lng]}</h4>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{line.desc[lng]}</p>
            </div>
          ))}
        </div>
      )}

      {/* Collaborators */}
      {s.isCollaborators && (
        <div className="grid sm:grid-cols-2 gap-2 mb-4">
          {LAB_COLLABORATORS.map((col, i) => (
            <div key={i} className="flex items-center gap-2 bg-teal-50 border border-teal-200 rounded-lg px-3 py-2.5">
              <Microscope className="w-4 h-4 text-teal-600 flex-shrink-0" />
              <span className="text-xs font-medium text-teal-800">{col[lng]}</span>
            </div>
          ))}
        </div>
      )}

      {/* Impact */}
      {s.impact && (
        <div className="grid sm:grid-cols-2 gap-3 mb-4">
          {[
            { key: 'ambiental', icon: Leaf, card: 'bg-emerald-50 border-emerald-200', iconText: 'text-emerald-600', titleText: 'text-emerald-800', bullet: 'text-emerald-500' },
            { key: 'social', icon: Users, card: 'bg-blue-50 border-blue-200', iconText: 'text-blue-600', titleText: 'text-blue-800', bullet: 'text-blue-500' },
            { key: 'economico', icon: Sprout, card: 'bg-amber-50 border-amber-200', iconText: 'text-amber-600', titleText: 'text-amber-800', bullet: 'text-amber-500' },
            { key: 'cientifico', icon: Shield, card: 'bg-teal-50 border-teal-200', iconText: 'text-teal-600', titleText: 'text-teal-800', bullet: 'text-teal-500' },
          ].map(({ key, icon: Icon, card, iconText, titleText, bullet }) => (
            <div key={key} className={`${card} border rounded-xl p-4`}>
              <div className="flex items-center gap-2 mb-2">
                <Icon className={`w-4 h-4 ${iconText}`} />
                <h4 className={`text-sm font-bold ${titleText} capitalize`}>
                  {lng === 'en'
                    ? { ambiental: 'Environmental', social: 'Social', economico: 'Economic', cientifico: 'Scientific' }[key]
                    : { ambiental: 'Ambiental', social: 'Social', economico: 'Económico', cientifico: 'Científico' }[key]}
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

      {/* Pillars */}
      {s.pillars && (
        <div className="flex flex-wrap gap-2 mb-4">
          {s.pillars[lng].map((pillar, i) => (
            <span key={i} className="bg-gradient-to-r from-violet-600 to-purple-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">{pillar}</span>
          ))}
        </div>
      )}

      {/* Media */}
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