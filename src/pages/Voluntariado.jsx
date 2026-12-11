import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Satellite, Users, Sparkles, ArrowRight, Award } from 'lucide-react';
import { BRIGADAS_CONTENT } from '@/lib/brigadasContent';
import VoluntariadoApoyoBanner from '@/components/voluntariado/VoluntariadoApoyoBanner';
import VoluntariadoEmpresarialBanner from '@/components/voluntariado/VoluntariadoEmpresarialBanner';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo } from '@/lib/seoConfig';
import { useLang } from '@/lib/LanguageContext';

const HERO_IMAGE = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/e180b6270_accioncomunitariadecolectadechilechicuaroteen5chinampas.jpeg';

const SANTUARIO_LOGOS = [
  {
    url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/afe9fc9a1_Logotipopositivo3.png',
    alt: 'Santuario Ajolote',
    className: 'h-14 sm:h-16',
  },
  {
    url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/520b2daac_1000025302.png',
    alt: 'CIMA Asociación Civil',
    className: 'h-14 sm:h-16',
  },
  {
    url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/b7ba370cc_logocircularilustrativotiendavegatalesverde.jpg',
    alt: 'Guardián del Ajolote',
    className: 'h-16 sm:h-20 rounded-full',
  },
];

export default function Voluntariado() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const c = BRIGADAS_CONTENT[lng].hero;

  const seo = getPageSeo('voluntariado', lng);
  if (seo.schema) {
    seo.schema.areaServed = 'Global';
    seo.schema.category = 'Environmental Conservation';
  }

  const virtualLabel = lng === 'en' ? 'Virtual Volunteer' : 'Voluntario Virtual';
  const virtualDesc = lng === 'en'
    ? 'Join the Remote Special Operations Unit. From anywhere in the world.'
    : 'Únete a la Unidad de Operaciones Especiales Remotas. Desde cualquier lugar del mundo.';
  const virtualCta = lng === 'en' ? 'I want to be a remote volunteer' : 'Quiero ser voluntario remoto';

  const presencialLabel = lng === 'en' ? 'In-Person Volunteer' : 'Voluntario Presencial';
  const presencialDesc = lng === 'en'
    ? 'Brigades for the Axolotl in Xochimilco. 15 people, 6 months, one cause.'
    : 'Brigadas por el Ajolote en Xochimilco. 15 personas, 6 meses, una causa.';
  const presencialCta = lng === 'en' ? 'I want to join the brigades' : 'Quiero ser parte de las brigadas';

  const explanationEs = 'Buscamos personas comprometidas con la restauración de Xochimilco: científicos, comunicólogos, diseñadores, traductores, brigadistas y ciudadanos que quieran sumar sus talentos a una causa real. No importa dónde estés, hay un lugar para ti en esta lucha por el ajolote y su hábitat.';
  const explanationEn = 'We seek people committed to restoring Xochimilco: scientists, communicators, designers, translators, brigade members, and citizens who want to bring their talents to a real cause. No matter where you are, there is a place for you in this fight for the axolotl and its habitat.';
  const explanation = lng === 'en' ? explanationEn : explanationEs;

  return (
    <div className="min-h-screen bg-white">
      <SeoHead {...seo} lang={lng} />

      {/* Hero image */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden h-[280px] sm:h-[380px]"
      >
        <img
          src={HERO_IMAGE}
          alt={lng === 'en' ? 'Community volunteer action in Xochimilco chinampas' : 'Acción comunitaria y voluntariado en chinampas de Xochimilco'}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/40 to-emerald-950/30" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-xs font-bold uppercase tracking-widest text-emerald-300 mb-2"
          >
            {c.badge}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="font-heading text-3xl sm:text-5xl font-black text-white leading-[1.05] tracking-tight max-w-2xl"
          >
            {c.title}
          </motion.h1>
        </div>
      </motion.section>

      {/* Brief explanation */}
      <section className="px-4 sm:px-6 py-8 sm:py-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            {lng === 'en' ? 'What we are looking for' : 'Lo que buscamos'}
          </div>
          <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
            {explanation}
          </p>
        </motion.div>
      </section>

      {/* Two eye-catching buttons */}
      <section className="px-4 sm:px-6 pb-10 sm:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="grid sm:grid-cols-2 gap-5 sm:gap-6 max-w-3xl mx-auto"
        >
          {/* Virtual button */}
          <Link
            to="/voluntariado/remoto"
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-500 via-cyan-600 to-teal-700 p-7 sm:p-9 text-left shadow-2xl shadow-teal-500/30 hover:scale-[1.03] hover:shadow-teal-500/40 transition-all duration-300 ring-2 ring-teal-400/30"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/25 backdrop-blur-sm flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <Satellite className="w-7 h-7 text-white" />
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-2">
                {virtualLabel}
              </h2>
              <p className="text-sm text-teal-50 leading-relaxed mb-5">
                {virtualDesc}
              </p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/20 backdrop-blur-sm text-sm font-bold text-white group-hover:bg-white/30 transition-colors">
                {virtualCta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          {/* In-person button */}
          <Link
            to="/voluntariado/brigadas"
            className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 p-7 sm:p-9 text-left shadow-2xl shadow-emerald-500/30 hover:scale-[1.03] hover:shadow-emerald-500/40 transition-all duration-300 ring-2 ring-emerald-400/30"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/25 backdrop-blur-sm flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-2">
                {presencialLabel}
              </h2>
              <p className="text-sm text-emerald-50 leading-relaxed mb-5">
                {presencialDesc}
              </p>
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/20 backdrop-blur-sm text-sm font-bold text-white group-hover:bg-white/30 transition-colors">
                {presencialCta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </motion.div>
      </section>

      {/* Guardián del Ajolote — Certificado de reconocimiento */}
      <section className="px-4 sm:px-6 pb-10 sm:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="max-w-3xl mx-auto"
        >
          <Link
            to="/certificado"
            className="group block relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-800 via-emerald-900 to-teal-950 p-8 sm:p-10 shadow-2xl hover:scale-[1.02] transition-all duration-300 ring-2 ring-amber-500/40"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-amber-400/15 rounded-full blur-3xl" />
            <div className="relative z-10 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber-400/20 border border-amber-400/40 mb-4">
                <Award className="w-8 h-8 text-amber-300" />
              </div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white mb-2">
                Guardián del Ajolote
              </h2>
              <p className="text-sm sm:text-base text-emerald-50/85 leading-relaxed max-w-xl mx-auto mb-5">
                Certificado de reconocimiento que CIMA A.C. otorga a personas y empresas comprometidas con la conservación del ajolote y el humedal de Xochimilco.
              </p>
              <span className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-400/20 border border-amber-400/40 text-sm font-bold text-amber-200 group-hover:bg-amber-400/30 transition-colors">
                Conoce el certificado
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </motion.div>
      </section>

      {/* Voluntariado empresarial banner */}
      <VoluntariadoEmpresarialBanner />

      {/* Donation banner (compact, at bottom) */}
      <VoluntariadoApoyoBanner />
    </div>
  );
}