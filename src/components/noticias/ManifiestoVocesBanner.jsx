import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export default function ManifiestoVocesBanner({ home = false }) {
  const reduceMotion = useReducedMotion();
  if (home) return (
    <section className="border-t-2 border-foreground/80">
      <div className="grid bg-[#fbf6e9] text-[#271d19] sm:grid-cols-[minmax(0,1fr)_28%]">
        <div className="px-3 py-2 sm:px-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <motion.span initial={false} whileInView={reduceMotion ? {} : {scale:[1,1.07,1]}} viewport={{once:true}} className="inline-flex items-center gap-1 bg-[#ffd255] px-2 py-1 uppercase"><AlertTriangle aria-hidden="true" size={14} />Crítica comunitaria</motion.span>
            <img src="/noticias/arca-tierra-logo.png" alt="" className="h-7 w-20 object-contain sm:h-8 sm:w-24" />
          </div>
          <h2 className="my-1 font-heading text-base font-bold leading-tight text-[#8a202b] sm:text-lg">A los empresarios de Arca Tierra</h2>
          <p className="text-xs font-semibold">Redacción La Voz del Humedal</p>
          <p className="my-1 text-sm">¿Catorce años de motores de gasolina? ¿Qué consecuencias legales y ecológicas se han documentado?</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-bold text-[#234c40]"><a className="inline-flex min-h-8 items-center justify-center rounded-sm bg-[#8a202b] px-3 py-1 text-sm font-bold leading-tight text-white hover:bg-[#661723] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" href="/noticias/voces-de-xochimilco-arca-tierra.html">Leer el manifiesto</a><a className="py-1 underline" href="/foro/arca-tierra">Agregar mi comentario</a></div>
        </div>
        <figure className="relative h-20 sm:h-full sm:min-h-20"><img src="https://media.base44.com/images/public/6a0001949163ade945a0c48b/4fcec8d5b_arcatierra2.JPG" alt="Embarcación del reportaje sobre Arca Tierra" className="absolute inset-0 h-full w-full object-cover" loading="lazy" /><figcaption className="absolute bottom-0 right-0 bg-black/75 px-2 py-1 text-[10px] text-white">Fotografía del expediente · CIMA A.C.</figcaption></figure>
      </div>
    </section>
  );
  return (
    <section className="w-full">
      <a href="/noticias/voces-de-xochimilco-arca-tierra.html" className="grid overflow-hidden rounded-sm border-y-4 border-double border-emerald-900 bg-[#f8f5e8] text-[#183d32] sm:grid-cols-[2fr_1fr]">
        <div className="self-center p-5 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest">Manifiesto · Especial de La Voz del Humedal</p>
          <h2 className="my-3 font-heading text-3xl font-bold sm:text-4xl">A los empresarios de Arca Tierra</h2>
          <p className="text-xs font-semibold">Redacción La Voz del Humedal</p>
          
          <p>Desde las chinampas, los barrios y la montaña, habitantes de Xochimilco toman la palabra sobre lo que significa sentirse despojados en su propio territorio.</p>
          <span className="mt-4 inline-block font-bold underline">Leer las voces de Xochimilco →</span>
        </div>
        <img src="https://media.base44.com/images/public/6a0001949163ade945a0c48b/4fcec8d5b_arcatierra2.JPG" alt="Fotografía del expediente de CIMA A.C. sobre Arca Tierra" loading="lazy" className="h-36 w-full object-cover sm:h-full sm:max-h-72" />
      </a>
    </section>
  );
}
