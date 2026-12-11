import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const reportUrl = '/noticias/cuando-nos-llevaron-el-agua.html';
const archivePhoto = 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/74362e2f569f180509ee985e5f10c98f_Acuexcomac_manantial_archivo_UACM.png';

export default function MemoriaAguaDestacada() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.a
      href={reportUrl}
      aria-label="Leer la investigación especial Cuando la ciudad se llevó el agua"
      initial={false}
      animate={reduceMotion ? {} : { y: [0, -3, 0] }}
      transition={reduceMotion ? {} : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      className="group/memoria relative order-2 block w-full min-w-0 overflow-hidden rounded-sm border border-[#b8954c] bg-[#19352d] p-3 text-left text-[#fffaf0] shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#963126] lg:order-3"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover/memoria:scale-105 motion-reduce:transition-none"
        style={{ backgroundImage: `linear-gradient(90deg, rgba(12,31,26,.96) 8%, rgba(12,31,26,.88) 52%, rgba(12,31,26,.55) 100%), url("${archivePhoto}")` }}
      />
      <span className="relative flex flex-col items-start">
        <span className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-[.12em] text-[#f5cd65] sm:text-[10px]">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#f5cd65] animate-pulse motion-reduce:animate-none" />
          Investigación especial
        </span>
        <strong className="mt-1 font-heading text-[15px] font-black leading-[1.12] sm:text-base lg:text-[17px]">
          Cuando la ciudad <span className="text-[#f5d477]">se llevó el agua</span>
        </strong>
        <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide underline underline-offset-2 sm:text-[11px]">
          Leer reportaje <ArrowUpRight aria-hidden="true" size={14} />
        </span>
        <span className="mt-1 hidden text-[9px] leading-tight text-[#e8dfc9] sm:block">Archivo Histórico de Xochimilco / UACM</span>
      </span>
    </motion.a>
  );
}
