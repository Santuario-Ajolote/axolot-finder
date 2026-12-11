import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, FlaskConical, Dna, Users } from 'lucide-react';
import { LAB_MEDIA } from '@/lib/laboratorioCoyoacanContent';

const PHOTOS = [
  { url: LAB_MEDIA.hero, label: 'Invernadero' },
  { url: LAB_MEDIA.facility, label: 'Instalación' },
  { url: LAB_MEDIA.labInterior, label: 'Laboratorio' },
  { url: LAB_MEDIA.workspace, label: 'Estación' },
];

export default function LaboratorioCoyoacanBanner() {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-6 bg-violet-600 rounded-full animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest text-violet-700">Proyectos en Curso · 2026</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl border border-violet-200/60"
        >
          {/* Top identity bar */}
          <div className="bg-gradient-to-r from-violet-700 via-purple-700 to-violet-800 px-5 sm:px-8 py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <FlaskConical className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-violet-100 text-[10px] font-bold uppercase tracking-widest leading-none mb-0.5">Santuario Ajolote · Coyoacán → Xochimilco</p>
              <p className="text-white font-heading font-bold text-sm sm:text-base leading-tight truncate">Conservación, Ajolotarios y Cooperativas</p>
            </div>
            <span className="hidden sm:inline-flex items-center gap-1 bg-amber-400 text-amber-900 text-[10px] font-black uppercase px-2.5 py-1 rounded-full flex-shrink-0">
              En Curso
            </span>
          </div>

          {/* Body — photo collage + text */}
          <div className="bg-white grid md:grid-cols-2 gap-0">
            {/* Photo collage */}
            <div className="grid grid-cols-2 gap-0.5 p-0.5">
              {PHOTOS.map((p, i) => (
                <div key={i} className="relative aspect-[4/3] overflow-hidden">
                  <img src={p.url} alt={p.label} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  <span className="absolute bottom-1 left-1 bg-black/60 text-white text-[9px] font-semibold px-1.5 py-0.5 rounded">{p.label}</span>
                </div>
              ))}
            </div>

            {/* Text + CTA */}
            <div className="flex flex-col justify-center p-5 sm:p-7">
              <h3 className="font-heading text-xl sm:text-2xl font-black text-violet-950 leading-tight mb-2">
                Del laboratorio en Coyoacán<br />
                <span className="text-violet-600">a las cooperativas en Xochimilco</span>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                Conservación genética del ajolote mexicano, creación de ajolotarios comunitarios y expansión del modelo en las cooperativas del humedal de Xochimilco. 11 familias genéticas y más de 150 familias beneficiadas.
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-violet-700 bg-violet-50 px-2 py-1 rounded-full border border-violet-100">
                  <Dna className="w-3 h-3" /> Genética
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
                  <Users className="w-3 h-3" /> Cooperativas
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-1 rounded-full border border-amber-100">
                  <FlaskConical className="w-3 h-3" /> Ciencia
                </span>
              </div>
              <Link
                to="/proyectos/laboratorio-reproduccion-coyoacan"
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm shadow-lg hover:shadow-violet-500/30 hover:scale-105 transition-all w-fit"
              >
                Ver proyecto completo
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}