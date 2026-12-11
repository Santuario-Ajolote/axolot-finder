import React from 'react';
import { motion } from 'framer-motion';
import { Scale, ShieldCheck, HeartPulse, Leaf, Globe, Users, FlaskConical, Droplets, Skull, BookOpen } from 'lucide-react';
import { CONCLUSION_GENERAL } from '@/lib/cempasuchilConclusionGeneral';

export default function ConclusionGeneralCempasuchil() {
  const { titulo, subtitulo, autor, parrafos, parrafosDestacados } = CONCLUSION_GENERAL;

  return (
    <section id="conclusion-general" className="scroll-mt-24">
      {/* Encabezado */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl bg-gradient-to-br from-emerald-950 via-teal-950 to-purple-950 border-2 border-emerald-800/50 overflow-hidden shadow-2xl"
      >
        {/* Banda superior */}
        <div className="bg-emerald-900/40 border-b border-emerald-700/50 px-5 sm:px-8 py-4">
          <div className="flex items-center gap-2 mb-2">
            <Scale className="w-5 h-5 text-amber-400" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">Conclusión General del Observatorio</span>
          </div>
          <h2 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight">{titulo}</h2>
          <p className="text-sm text-emerald-200 mt-2 font-semibold">{subtitulo}</p>
          <p className="text-xs text-emerald-300/70 mt-1">{autor}</p>
        </div>

        {/* Cuerpo */}
        <div className="px-5 sm:px-8 py-6 sm:py-8 space-y-4">
          {parrafos.map((parrafo, i) => {
            const destacado = parrafosDestacados?.includes(i);
            return (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className={`text-sm sm:text-[15px] leading-relaxed ${
                  destacado
                    ? 'bg-amber-500/10 border-l-4 border-amber-500 pl-4 py-2 text-amber-100 font-medium rounded-r-lg'
                    : 'text-emerald-50/90'
                }`}
              >
                {parrafo}
              </motion.p>
            );
          })}
        </div>

        {/* Pie con iconos de dimensiones */}
        <div className="bg-emerald-900/30 border-t border-emerald-700/50 px-5 sm:px-8 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="flex flex-col items-center gap-1">
              <Globe className="w-5 h-5 text-amber-400" />
              <span className="text-[10px] text-emerald-200 font-medium">Soberanía Genética</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <HeartPulse className="w-5 h-5 text-rose-400" />
              <span className="text-[10px] text-emerald-200 font-medium">Salud Pública</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Droplets className="w-5 h-5 text-cyan-400" />
              <span className="text-[10px] text-emerald-200 font-medium">Responsabilidad Ambiental</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Leaf className="w-5 h-5 text-emerald-400" />
              <span className="text-[10px] text-emerald-200 font-medium">Conservación del Humedal</span>
            </div>
          </div>
          <p className="text-center text-[10px] text-emerald-300/60 mt-4 italic">
            Observatorio Cempasúchil — Santuario Ajolote | CIMA A.C.
          </p>
        </div>
      </motion.div>
    </section>
  );
}