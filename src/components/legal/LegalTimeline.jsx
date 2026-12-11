import React from 'react';
import { motion } from 'framer-motion';
import { TIMELINE } from '@/lib/legalContent';

export default function LegalTimeline({ isEs }) {
  return (
    <section className="mt-12 border-t border-border pt-8">
      <p className="text-xs font-bold uppercase tracking-widest text-red-700">{isEs ? 'II. Evidencia satelital' : 'II. Satellite evidence'}</p>
      <h2 className="font-heading text-2xl font-black sm:text-3xl">{isEs ? 'Doce años en ocho imágenes' : 'Twelve years in eight images'}</h2>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        {isEs ? 'Capturas de Google Earth centradas en 19°16’47.9” N, 99°06’11.8” O. Son observaciones preliminares sujetas a verificación oficial.' : 'Google Earth captures centered on 19°16’47.9” N, 99°06’11.8” W. Preliminary observations subject to official verification.'}
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {TIMELINE.map((t, i) => (
          <motion.figure
            key={t.when}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 2) * 0.08 }}
            className={`overflow-hidden rounded-2xl border bg-card shadow-sm ${t.hot ? 'border-red-300 ring-1 ring-red-200' : 'border-border'}`}
          >
            <div className="relative">
              <img src={t.img} alt={`${isEs ? t.when : t.whenEn}: ${isEs ? t.es : t.en}`} className="aspect-[16/9] w-full object-cover" loading="lazy" />
              <span className={`absolute left-2 top-2 rounded-md px-2 py-1 text-xs font-black uppercase tracking-wide text-white ${t.hot ? 'bg-red-600' : 'bg-black/70'}`}>
                {isEs ? t.when : t.whenEn}
              </span>
            </div>
            <figcaption className="p-3 text-sm text-muted-foreground">{isEs ? t.es : t.en}</figcaption>
          </motion.figure>
        ))}
      </div>
      <p className="mt-4 text-xs italic text-muted-foreground">
        {isEs ? 'La secuencia no prueba por sí sola quién ejecutó las obras ni su ilegalidad, pero es un indicio objetivo: el retiro del arbolado, el estacionamiento y las embarcaciones aparecen en dos años dentro de un Área Natural Protegida.' : 'The sequence alone does not prove who carried out the works or their illegality, but it is objective evidence: tree removal, parking and boats appear within two years inside a Protected Natural Area.'}
      </p>
    </section>
  );
}