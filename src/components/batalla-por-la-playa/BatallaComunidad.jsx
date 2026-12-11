import React from 'react';
import { motion } from 'framer-motion';
import { Users, ArrowDown } from 'lucide-react';
import { CADENA_ORGANIZACION, IMAGES } from '@/lib/batallaPlayaContent';

export default function BatallaComunidad({ lang }) {
  const isEs = lang === 'es';
  return (
    <section id="comunidad" className="py-12 sm:py-16 bg-white scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-1.5 text-blue-600 text-xs font-bold uppercase tracking-wider mb-2">
            <Users className="w-4 h-4" /> {isEs ? 'La Comunidad se Organiza' : 'The Community Organizes'}
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-900 mb-4">
            {isEs ? 'La Comunidad' : 'The Community'}
          </h2>
          <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto italic mb-6">
            {isEs
              ? 'Una persona puede denunciar. Una comunidad organizada puede transformar un conflicto.'
              : 'One person can report. An organized community can transform a conflict.'}
          </p>
        </div>

        {/* Cadena de organización */}
        <div className="flex flex-col items-center gap-1 mb-8">
          {CADENA_ORGANIZACION.map((step, i) => (
            <React.Fragment key={i}>
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-emerald-600 text-white font-bold text-sm px-5 py-2 rounded-full shadow-md"
              >
                {isEs ? step.es : step.en}
              </motion.div>
              {i < CADENA_ORGANIZACION.length - 1 && <ArrowDown className="w-4 h-4 text-emerald-300" />}
            </React.Fragment>
          ))}
        </div>

        {/* Fórmula */}
        <div className="bg-gradient-to-r from-emerald-800 to-teal-800 rounded-2xl p-5 sm:p-6 text-center text-white">
          <p className="font-heading text-sm sm:text-base font-bold leading-relaxed">
            {isEs ? 'ORGANIZACIÓN AMBIENTAL =' : 'ENVIRONMENTAL ORGANIZATION ='}{' '}
            <span className="text-amber-300">
              {isEs ? 'TERRITORIO + COMUNIDAD + EVIDENCIA + CIENCIA + DERECHO + COMUNICACIÓN + PERSISTENCIA' : 'TERRITORY + COMMUNITY + EVIDENCE + SCIENCE + LAW + COMMUNICATION + PERSISTENCE'}
            </span>
          </p>
        </div>

        {/* Imagen de protesta */}
        <div className="mt-8 rounded-2xl overflow-hidden shadow-lg">
          <img src={IMAGES.letreros} alt="Manifestantes con letreros La playa no se vende se defiende en Playa Las Cocinas Nayarit" className="w-full h-auto" loading="lazy" />
        </div>
      </div>
    </section>
  );
}