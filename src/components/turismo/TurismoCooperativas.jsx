import React from 'react';
import { motion } from 'framer-motion';
import { Anchor, Scale, AlertTriangle, ExternalLink } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { COOPERATIVAS, IMAGES } from '@/lib/turismoContent';

export default function TurismoCooperativas() {
  const { lang } = useLang();

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Cooperativas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-foreground mb-3">
            {lang === 'es' ? 'Cooperativas de la Comunidad' : 'Community Cooperatives'}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            {lang === 'es'
              ? 'Trabajamos directamente con las cooperativas de Xochimilco para garantizar que cada peso llegue a la comunidad.'
              : 'We work directly with Xochimilco cooperatives to ensure every peso reaches the community.'}
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-5 mb-16">
          {COOPERATIVAS.map((coop, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30 border-2 border-emerald-200 dark:border-emerald-800/50 p-6 text-center shadow-sm"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-600 text-white mb-3">
                <Anchor className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-foreground mb-1.5 text-sm">{coop.nombre}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {lang === 'es' ? coop.desc_es : coop.desc_en}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Demandas legales contra motores */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden shadow-xl relative"
        >
          <div className="grid sm:grid-cols-3 h-64">
            <img
              src={IMAGES.motorMistica}
              alt="Trajinera con niebla matutina en Xochimilco"
              className="w-full h-full object-cover"
            />
            <img
              src={IMAGES.motorCirculado}
              alt="Motor de gasolina en trajinera"
              className="w-full h-full object-cover"
            />
            <img
              src={IMAGES.motorPersona}
              alt="Persona en la parte posterior de una trajinera"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-900/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold uppercase tracking-widest mb-3">
              <AlertTriangle className="w-3.5 h-3.5" />
              {lang === 'es' ? 'Acción Legal' : 'Legal Action'}
            </div>
            <h3 className="font-heading text-xl font-bold text-white mb-1">
              {lang === 'es' ? 'Nosotros No Usamos Lanchas de Motor' : 'We Do Not Use Motor Boats'}
            </h3>
            <p className="text-white/85 text-xs leading-relaxed max-w-2xl mb-3">
              {lang === 'es'
                ? 'Como Asociación Civil, mantenemos demandas legales activas para prohibir el uso de motores de gasolina en los canales y zonas chinamperas de Xochimilco. El uso de motores contamina el agua, destruye el hábitat del ajolote y daña el ecosistema del humedal.'
                : 'As a Civil Association, we maintain active lawsuits to prohibit the use of gasoline motors in the canals and chinampa zones of Xochimilco. Motor use pollutes the water, destroys axolotl habitat, and damages the wetland ecosystem.'}
            </p>
            <a
              href="https://www.santuarioajolote.com/arcatierra"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-lg transition-colors"
            >
              <Scale className="w-3.5 h-3.5" />
              {lang === 'es' ? 'Consulta la demanda' : 'View the lawsuit'}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </motion.div>


      </div>
    </section>
  );
}