import React from 'react';
import { motion } from 'framer-motion';
import { Waves, Activity, Turtle, Footprints } from 'lucide-react';
import { IMPACTO_AMBIENTAL } from '@/lib/batallaPlayaContent';

const ICONS = { Waves, Activity, Turtle, Footprints };

export default function BatallaImpacto({ lang }) {
  const isEs = lang === 'es';
  return (
    <section id="impacto" className="py-12 sm:py-16 bg-emerald-50/30 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-900 mb-3">
            {isEs ? 'Impacto Ambiental' : 'Environmental Impact'}
          </h2>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto">
            {isEs
              ? 'Las obras de protección costera y el enrocamiento pueden afectar el ecosistema de la playa de múltiples maneras.'
              : 'Coastal protection works and riprap can affect the beach ecosystem in multiple ways.'}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {IMPACTO_AMBIENTAL.map((item, i) => {
            const Icon = ICONS[item.icon] || Waves;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-xl shadow-md border border-emerald-100 p-5"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-emerald-900 mb-1">{isEs ? item.titulo.es : item.titulo.en}</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{isEs ? item.descripcion.es : item.descripcion.en}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}