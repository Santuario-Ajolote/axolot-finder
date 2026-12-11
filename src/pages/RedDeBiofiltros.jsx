import React from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Target } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import SeoHead from '@/components/SEO/SeoHead';
import { getPageSeo } from '@/lib/seoConfig';
import BiofiltrosHero from '@/components/biofiltros/BiofiltrosHero';
import RedActual from '@/components/biofiltros/RedActual';
import ArquitecturaSistema from '@/components/biofiltros/ArquitecturaSistema';
import FichasMateriales from '@/components/biofiltros/FichasMateriales';
import ManualConstruccion from '@/components/biofiltros/ManualConstruccion';
import EstacionSolar from '@/components/biofiltros/EstacionSolar';
import VegetacionFiltrante from '@/components/biofiltros/VegetacionFiltrante';
import HumedalArtificial from '@/components/biofiltros/HumedalArtificial';
import MotorFisicoquimico from '@/components/biofiltros/MotorFisicoquimico';
import ProgramaInvestigacion from '@/components/biofiltros/ProgramaInvestigacion';
import BiofiltrosCTA from '@/components/biofiltros/BiofiltrosCTA';
import InformeBiofiltros from '@/components/biofiltros/InformeBiofiltros';
import { OBJETIVOS } from '@/lib/biofiltrosContent';

export default function RedDeBiofiltros() {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';

  const seo = getPageSeo('redBiofiltros', lng);

  return (
    <div className="min-h-screen bg-background">
      <SeoHead {...seo} lang={lng} />

      <BiofiltrosHero />

      {/* Resumen Ejecutivo */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-2 mb-4">
              <FlaskConical className="w-5 h-5 text-cyan-600" />
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">
                {lng === 'en' ? 'Executive Summary' : 'Resumen Ejecutivo'}
              </span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground mb-4">
              {lng === 'en' ? 'From filter to ecosystem' : 'De filtro a ecosistema'}
            </h2>
            <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
              <p>
                {lng === 'en'
                  ? 'The Biofilter and Artificial Wetland Network of San Gregorio is a low-cost ecological infrastructure proposal to improve water quality in the agricultural systems and canals of Xochimilco, combining physical, chemical and biological processes.'
                  : 'La Red de Biofiltros y Humedales Artificiales de San Gregorio es una propuesta de infraestructura ecológica de bajo costo destinada a mejorar la calidad del agua en los sistemas agrícolas y canales de Xochimilco, mediante la combinación de procesos físicos, químicos y biológicos.'}
              </p>
              <p>
                {lng === 'en'
                  ? 'The project originated in the Humedal San Gregorio 1, where biofilters were designed for ditches with modules built with wood and galvanized mesh, using mineral materials and adsorbents such as tezontle, tepojal and activated carbon.'
                  : 'El proyecto parte de una experiencia desarrollada en el Humedal San Gregorio 1, donde se diseñaron biofiltros para zanjas con módulos construidos con madera y malla galvanizada, utilizando materiales minerales y adsorbentes como tezontle, tepojal y carbón activado.'}
              </p>
              <div className="rounded-xl bg-cyan-50 border border-cyan-200 p-4">
                <p className="font-semibold text-cyan-900 text-sm mb-1">
                  {lng === 'en' ? 'The key question:' : 'La pregunta clave:'}
                </p>
                <p className="text-cyan-800 text-sm italic">
                  {lng === 'en'
                    ? 'Not "how do we filter water?" but "how do we design the conditions for water to sustain life again?"'
                    : 'No "¿cómo filtramos el agua?" sino "¿cómo diseñamos las condiciones para que el agua vuelva a sostener vida?"'}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Objetivos */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-cyan-50/30 to-white">
        <div className="max-w-6xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
            <Target className="w-8 h-8 text-cyan-600 mx-auto mb-3" />
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-foreground mb-3">
              {lng === 'en' ? 'Objectives' : 'Objetivos'}
            </h2>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
              {lng === 'en'
                ? 'Design, implement and document a Community Network of Biofilters and Artificial Wetlands using locally available mineral materials, low-cost technologies, solar energy and natural filtration, adsorption and biodegradation processes.'
                : 'Diseñar, implementar y documentar una Red Comunitaria de Biofiltros y Humedales Artificiales utilizando materiales minerales disponibles localmente, tecnologías de bajo costo, energía solar y procesos naturales de filtración, adsorción y biodegradación.'}
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {OBJETIVOS.map((obj, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border border-border/50 bg-card p-4 shadow-sm"
              >
                <div className="text-2xl mb-2">{obj.icon}</div>
                <h3 className="font-bold text-sm text-foreground mb-1">{lng === 'en' ? obj.titulo_en : obj.titulo_es}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{lng === 'en' ? obj.desc_en : obj.desc_es}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <RedActual />
      <HumedalArtificial />
      <MotorFisicoquimico />
      <ArquitecturaSistema />
      <FichasMateriales />
      <VegetacionFiltrante />
      <EstacionSolar />
      <ProgramaInvestigacion />
      <InformeBiofiltros />
      <ManualConstruccion />
      <BiofiltrosCTA />
    </div>
  );
}