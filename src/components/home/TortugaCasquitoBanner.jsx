import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Microscope, Dna, ShieldAlert } from 'lucide-react';
import { TORTUGA_MEDIA } from '@/lib/tortugaCasquitoContent';

const PHOTOS = [
  { url: TORTUGA_MEDIA.hero, label: 'Ejemplar' },
  { url: TORTUGA_MEDIA.holding, label: 'Campo' },
];

export default function TortugaCasquitoBanner() {
  return (
    <section className="py-3 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-5 bg-teal-600 rounded-full animate-pulse" />
          <span className="text-[11px] font-bold uppercase tracking-widest text-teal-700">Proyecto en Ejecución · 2026</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-2xl overflow-hidden shadow-xl border border-teal-200/60"
        >
          {/* Top identity bar */}
          <div className="bg-gradient-to-r from-teal-700 via-emerald-700 to-teal-700 px-4 sm:px-6 py-2.5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
              <Microscope className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-teal-100 text-[9px] font-bold uppercase tracking-widest leading-none mb-0.5">Santuario Ajolote · CIMA A.C. · Xochimilco</p>
              <p className="text-white font-heading font-bold text-xs sm:text-sm leading-tight truncate">Refugio de la Tortuga Casquito de Xochimilco</p>
            </div>
            <span className="inline-flex items-center gap-1 bg-amber-400 text-amber-900 text-[9px] font-black uppercase px-2 py-0.5 rounded-full flex-shrink-0">
              En Ejecución
            </span>
          </div>

          {/* Body — photo collage + text */}
          <div className="bg-white grid md:grid-cols-2 gap-0">
            {/* Photo collage */}
            <div className="grid grid-cols-2 gap-0.5 p-0.5">
              {PHOTOS.map((p, i) => (
                <div key={i} className="relative aspect-[3/4] overflow-hidden bg-teal-50">
                  <img src={p.url} alt={p.label} className="w-full h-full object-contain p-0.5 hover:scale-105 transition-transform duration-500" />
                  <span className="absolute bottom-0.5 left-0.5 bg-black/60 text-white text-[8px] font-semibold px-1 py-0.5 rounded">{p.label}</span>
                </div>
              ))}
            </div>

            {/* Text + CTA */}
            <div className="flex flex-col justify-center p-4 sm:p-5">
              <h3 className="font-heading text-base sm:text-lg font-black text-teal-950 leading-tight mb-1.5">
                Conservar la tortuga<br /><span className="text-teal-600">es conservar Xochimilco</span>
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                Investigación genética de <em>Kinosternon hirtipes hirtipes</em> — 8 ejemplares muestreados, análisis de ADN y un refugio que conecta ciencia, comunidad y restauración del humedal.
              </p>
              <div className="flex flex-wrap gap-1.5 mb-3">
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded-full border border-teal-100">
                  <Dna className="w-2.5 h-2.5" /> Genética
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded-full border border-emerald-100">
                  <Microscope className="w-2.5 h-2.5" /> Ciencia
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded-full border border-amber-100">
                  <ShieldAlert className="w-2.5 h-2.5" /> Vigilancia
                </span>
              </div>
              <Link
                to="/proyectos/refugio-tortuga-casquito"
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-lg hover:shadow-teal-500/30 hover:scale-105 transition-all w-fit"
              >
                Ver proyecto completo
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}