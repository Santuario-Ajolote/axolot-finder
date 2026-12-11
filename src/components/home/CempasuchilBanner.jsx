import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Skull } from 'lucide-react';
import { CEMPASUCHIL_IMAGES } from '@/lib/cempasuchilStats';

const STRIPS = [
  { src: CEMPASUCHIL_IMAGES.produccionViveros, label: 'Producción' },
  { src: CEMPASUCHIL_IMAGES.fumigacionSinEquipo, label: 'Toxicología' },
  { src: CEMPASUCHIL_IMAGES.davidAlice, label: 'Biopiratería' },
  { src: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/daadc9032_Cempaschilbajoescrutinioeditorial.png', label: 'Empresas' },
];

export default function CempasuchilBanner() {
  return (
    <section className="py-5 sm:py-8 px-3 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-purple-600/40 bg-purple-950"
        >
          {/* Capa de imagen principal */}
          <div className="absolute inset-0">
            <img
              src="https://media.base44.com/images/public/6a0001949163ade945a0c48b/33577232d_cempaenlaschinampasflordemuertos.jpg"
              alt="Cempasúchil en las chinampas, flor de muertos"
              className="w-full h-full object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-950 via-purple-950/80 to-purple-900/40" />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-950/90 via-transparent to-amber-900/30" />
          </div>

          {/* Patrón radial sutil */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{ backgroundImage: 'radial-gradient(circle at 85% 15%, rgba(251,191,36,0.45) 0%, transparent 45%), radial-gradient(circle at 10% 90%, rgba(190,24,93,0.35) 0%, transparent 45%)' }}
          />

          {/* Tira de imágenes superior (desktop) */}
          <div className="absolute top-0 right-0 hidden lg:flex w-[52%] h-full">
            {STRIPS.map((s, i) => (
              <div key={i} className="relative flex-1 h-full overflow-hidden border-l border-white/10">
                <img src={s.src} alt={s.label} className="w-full h-full object-cover opacity-70" loading="lazy" />
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-wider text-white/90 bg-black/50 px-1.5 py-0.5 rounded whitespace-nowrap">
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          {/* Calavera decorativa */}
          <Skull className="absolute top-3 right-3 w-7 h-7 sm:w-10 sm:h-10 text-amber-300/25 hidden sm:block" />

          <div className="relative z-10 p-4 sm:p-6 lg:p-8 lg:w-[50%]">
            {/* Etiqueta */}
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 bg-amber-400/90 text-purple-950 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full shadow-lg">
                <Skull className="w-2.5 h-2.5" /> Día de Muertos 2026
              </span>
            </div>

            {/* Título */}
            <h2 className="font-heading text-lg sm:text-2xl lg:text-3xl font-bold text-white mb-1.5 sm:mb-2 leading-[1.1] drop-shadow-2xl">
              Cempasúchil: <span className="text-amber-300">Biopiratería</span> y Soberanía Genética
            </h2>

            {/* Subtítulo / lead periodístico */}
            <p className="text-white/90 text-xs sm:text-sm mb-3 sm:mb-4 max-w-md leading-relaxed">
              De las semillas originarias a las patentes internacionales y la presión química sobre el humedal de Xochimilco. Una investigación científica y periodística sobre la flor del Día de Muertos.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <Link to="/observatorio-cempasuchil" className="flex-1 sm:flex-none">
                <motion.span
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-amber-400 text-purple-950 font-bold px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-sm hover:bg-amber-300 transition-colors shadow-xl border border-amber-200/60"
                >
                  Leer investigación <ArrowRight className="w-4 h-4" />
                </motion.span>
              </Link>

            </div>

            <p className="text-white/55 text-[10px] sm:text-xs mt-4 sm:mt-5">
              Corte documental: 26 de octubre de 2026 · Santuario Ajolote · CIMA A.C.
            </p>
          </div>

          {/* Tira de imágenes inferior (mobile) */}
          <div className="lg:hidden flex divide-x divide-white/10 border-t border-white/10">
            {STRIPS.map((s, i) => (
              <div key={i} className="relative flex-1 h-24 overflow-hidden">
                <img src={s.src} alt={s.label} className="w-full h-full object-cover opacity-80" loading="lazy" />
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[9px] font-bold uppercase tracking-wide text-white/90 bg-black/60 px-1 py-0.5 rounded whitespace-nowrap">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </motion.article>
      </div>
    </section>
  );
}