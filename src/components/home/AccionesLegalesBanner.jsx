import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Gavel, Scale, ShieldAlert } from 'lucide-react';
import { IMG } from '@/lib/legalContent';

const PHOTOS = [
  { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/b2520013d_MURTEDELAJOLOTE.jpg', label: 'Ecocidio documentado' },
  { url: 'https://media.base44.com/images/public/6a0001949163ade945a0c48b/23f36aca8_arcatierramotoresdegas.JPG', label: 'Motores ilegales' },
  { url: IMG.embarcaciones2025, label: 'Trajineras sin permiso' },
  { url: IMG.atraques2026, label: 'Atraques en el canal' },
];

export default function AccionesLegalesBanner() {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-6 bg-red-600 rounded-full animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest text-red-700">Proyectos en Curso · 2026</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl border border-red-200/60"
        >
          {/* Top identity bar */}
          <div className="bg-gradient-to-r from-red-800 via-red-700 to-rose-800 px-5 sm:px-8 py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <Gavel className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-red-100 text-[10px] font-bold uppercase tracking-widest leading-none mb-0.5">CIMA A.C. · Santuario Ajolote</p>
              <p className="text-white font-heading font-bold text-sm sm:text-base leading-tight truncate">Acciones Legales — Defensa del Humedal</p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 bg-amber-400 text-amber-900 text-[10px] font-black uppercase px-2.5 py-1 rounded-full flex-shrink-0">
              En Curso
            </span>
          </div>

          {/* Body — photo collage + text */}
          <div className="bg-white grid md:grid-cols-2 gap-0">
            {/* Photo collage — 4 fotos a sangre, sin huecos */}
            <div className="grid grid-cols-2 grid-rows-2 gap-px bg-white h-full min-h-[260px]">
              {PHOTOS.map((p, i) => (
                <div key={i} className="relative overflow-hidden">
                  <img
                    src={p.url}
                    alt={p.label}
                    className="absolute inset-0 h-full w-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-1.5 left-1.5 bg-black/65 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded">{p.label}</span>
                </div>
              ))}
            </div>

            {/* Text + CTA */}
            <div className="flex flex-col justify-center p-5 sm:p-7">
              <h3 className="font-heading text-xl sm:text-2xl font-black text-red-950 leading-tight mb-2">
                7 años de lucha<br />
                <span className="text-red-600">legal por el ajolote</span>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Más de 30 casos por delitos ambientales dentro de la ANP. Denuncias formales ante PROFEPA, SEDEMA, CORENADR y la PAOT. Demanda histórica contra Arca Tierra, expedientes de ecocidio y defensa legal del ANP Xochimilco.
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-700 bg-red-50 px-2 py-1 rounded-full border border-red-100">
                  <ShieldAlert className="w-3 h-3" /> Ecocidio
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-1 rounded-full border border-amber-100">
                  <Scale className="w-3 h-3" /> Litigio
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-green-700 bg-green-50 px-2 py-1 rounded-full border border-green-100">
                  <Gavel className="w-3 h-3" /> 2 Victorias
                </span>
              </div>
              <Link
                to="/legal"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-700 hover:bg-red-800 text-white font-bold text-sm shadow-lg hover:shadow-red-500/30 hover:scale-105 transition-all w-fit"
              >
                Ver acciones legales
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}