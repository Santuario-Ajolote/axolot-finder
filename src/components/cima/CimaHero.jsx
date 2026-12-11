import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { CIMA, CIMA_IMG, CIMA_LOGOS } from '@/lib/cimaContent';

export default function CimaHero() {
  return (
    <section className="relative min-h-[520px] flex items-end overflow-hidden">
      <img
        src={CIMA_IMG.voluntariado}
        alt="Voluntarios y comunidad chinampera durante una jornada de colecta en Xochimilco"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1C29] via-[#0B1C29]/85 to-[#0B1C29]/35" />

      <div className="relative max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-24 pb-10">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <img
            src={CIMA_LOGOS.cima}
            alt="Logotipo de CIMA A.C., Comunidad Independiente de Manejo Ambiental"
            className="w-24 h-24 sm:w-32 sm:h-32 object-contain bg-white/95 rounded-2xl p-2 shadow-xl ring-2 ring-white/40 mb-4"
          />
          <span className="inline-block px-2.5 py-1 rounded-full bg-[#43BAA8] text-[#0B1C29] text-[10px] sm:text-[11px] font-black uppercase tracking-widest mb-3">
            Asociación civil · México
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.05] max-w-3xl">
            {CIMA.motto}
          </h1>
          <p className="text-white/85 text-sm sm:text-lg mt-3 max-w-2xl leading-relaxed">{CIMA.subtitle}</p>

          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href="#ejes"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#16725B] hover:bg-[#1c8a6e] text-white font-bold text-sm shadow-lg transition-colors"
            >
              Conoce nuestro trabajo <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#participa"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-white/35 text-white hover:bg-white/10 font-semibold text-sm transition-colors"
            >
              <Mail className="w-4 h-4" /> Colabora con CIMA
            </a>
          </div>

          <p className="flex items-center gap-1.5 text-[11px] text-white/60 mt-4">
            <MapPin className="w-3.5 h-3.5" />
            Constituida el {CIMA.founded} · Protocolización: {CIMA.deed}
          </p>
        </motion.div>
      </div>
    </section>
  );
}