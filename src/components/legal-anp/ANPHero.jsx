import React from 'react';
import { motion } from 'framer-motion';
import { Scale, ShieldCheck, Landmark, Waves } from 'lucide-react';

const FOTO =
  'https://media.base44.com/images/public/6a0001949163ade945a0c48b/67fc1810f_generated_image.png';

const CHIPS = [
  { icon: Landmark, label: 'ANP-119 · Decreto 1992' },
  { icon: Waves, label: 'Sitio Ramsar 1363' },
  { icon: ShieldCheck, label: 'Xochimilco y San Gregorio' },
];

export default function ANPHero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative rounded-3xl overflow-hidden shadow-xl border border-emerald-900/20 mb-5"
    >
      <img
        src={FOTO}
        alt="Motores de gasolina, construcciones irregulares y espectáculos en los canales de Xochimilco"
        className="w-full h-[300px] sm:h-[320px] object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/85 to-emerald-950/35" />

      <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-7">
        <span className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full bg-amber-400 text-emerald-950 text-[10px] sm:text-[11px] font-black uppercase tracking-wider mb-2 shadow">
          <Scale className="w-3 h-3" />
          Compendio Legal Virtual
        </span>

        <h1 className="font-heading text-2xl sm:text-4xl font-bold text-white leading-tight drop-shadow">
          Abogado del ANP de Xochimilco
        </h1>
        <p className="text-white/85 text-xs sm:text-sm mt-1.5 max-w-xl leading-snug drop-shadow">
          Invasiones, motores de gasolina y espectáculos en los canales: consulta qué es legal, con qué
          ley se sustenta, quién es la autoridad responsable y cómo presentar una denuncia real.
        </p>

        <div className="flex flex-wrap gap-1.5 mt-3">
          {CHIPS.map((chip) => (
            <span
              key={chip.label}
              className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold text-white/90 bg-white/12 backdrop-blur-sm border border-white/20 rounded-full px-2.5 py-1"
            >
              <chip.icon className="w-3 h-3 text-amber-300" />
              {chip.label}
            </span>
          ))}
        </div>
      </div>
    </motion.section>
  );
}