import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ART_FIGURES, MEDIA, SLUG } from '@/lib/entrevistaBastida';

export default function SegundaPrimeraPlana() {
  const reducedMotion = useReducedMotion();
  const href = '/entrevistas/' + SLUG;
  const tule = ART_FIGURES.find(figure => figure.n === 2)?.images[0];

  return (
    <>
      <p className="m-0 flex min-h-8 items-center justify-center bg-[#d7ebbd] px-3 py-1 text-center font-heading text-sm font-bold tracking-wide text-[#23432a]">
        Nuestra nueva sección de entrevistas
      </p>
      <section aria-labelledby="bastida-portada" className="border-y-4 border-double border-stone-800 bg-[#f8f4e9] text-stone-900">
      <div className="grid md:grid-cols-[1fr_1.12fr]">
        <div className="flex flex-col items-start justify-center gap-4 p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-widest">
            <motion.span initial={reducedMotion ? false : {rotate: -6, scale: 1.08}}
              whileInView={{rotate: -2, scale: 1}} viewport={{once: true}}
              transition={{duration: reducedMotion ? 0 : 0.55}}
              className="border-2 border-[#963421] px-2 py-1 text-[#963421]">¡Extra, extra!</motion.span>
            <span>Cultura y territorio</span>
          </div>
          <h3 id="bastida-portada" className="font-heading text-3xl font-bold leading-tight sm:text-4xl">
            <Link to={href}>Xochimilco: la historia no es una mercancía</Link>
          </h3>
          <figure className="flex items-center gap-4">
            <Link to={href} className="shrink-0"><img src={MEDIA.portrait.url} alt={MEDIA.portrait.alt}
              className="h-28 w-24 border border-stone-400 object-cover object-top sm:h-32 sm:w-28" /></Link>
            <figcaption>
              <span className="block text-xs uppercase tracking-wide">Entrevista con</span>
              <strong className="block font-heading text-xl">Luis Abel Bastida</strong>
              <span className="block text-xs">Retrato · {MEDIA.portrait.credit}</span>
            </figcaption>
          </figure>
          <div className="flex w-full flex-wrap items-center justify-between gap-3 border-t border-stone-400 pt-3 text-sm">
            <span>Por Gerard Ikbal</span>
            <Link className="font-bold text-[#86321e] underline underline-offset-4" to={href}>Leer la entrevista →</Link>
          </div>
        </div>
        {tule && <figure className="flex min-w-0 flex-col justify-center bg-[#252c26] p-3 text-stone-100 sm:p-4">
          <Link to={href} className="block"><img src={tule.url} alt={tule.alt}
            className="max-h-48 w-full object-contain" /></Link>
          <figcaption className="mt-3 border-t border-stone-500 pt-2 text-xs leading-relaxed">
            <i>Proceso de montaje del Laboratorio Lacustre</i> · Madera de pino y tule, 2023. Cortesía de Rodrigo Ocaña.
          </figcaption>
        </figure>}
      </div>
      </section>
    </>
  );
}