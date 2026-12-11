import React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';
import { IMAGES } from '@/lib/batallaPlayaContent';

export default function BatallaBatallaNoTermino({ lang }) {
  const isEs = lang === 'es';
  const preguntas = [
    { es: '¿Quién retira las piedras?', en: 'Who removes the stones?' },
    { es: '¿Cómo se restaura la playa?', en: 'How is the beach restored?' },
    { es: '¿Cómo se recupera la dinámica costera?', en: 'How is coastal dynamics recovered?' },
    { es: '¿Cómo se garantiza el acceso público?', en: 'How is public access guaranteed?' },
    { es: '¿Cómo se monitorea la recuperación?', en: 'How is recovery monitored?' },
    { es: '¿Cómo evitamos que vuelva a suceder?', en: 'How do we prevent it from happening again?' },
  ];

  return (
    <section id="batalla-no-termino" className="relative py-12 sm:py-16 overflow-hidden scroll-mt-20">
      <div className="absolute inset-0">
        <img src={IMAGES.piedras2} alt="Enrocamiento y rocas en Playa Las Cocinas Punta de Mita Nayarit" className="w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-black/75" />
      </div>
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-white text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold mb-2 leading-tight">
            {isEs ? 'LA CONCESIÓN FUE REVOCADA.' : 'THE CONCESSION WAS REVOKED.'}
          </h2>
          <p className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold mb-8 text-amber-300">
            {isEs ? 'PERO LA PLAYA TODAVÍA NECESITA SER RESTAURADA.' : 'BUT THE BEACH STILL NEEDS TO BE RESTORED.'}
          </p>

          <div className="grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
            {preguntas.map((q, i) => (
              <div key={i} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-3 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-300 flex-shrink-0" />
                <p className="text-xs sm:text-sm font-semibold text-left">{isEs ? q.es : q.en}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}