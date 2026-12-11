import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Droplets, Sun, Leaf, FlaskConical, FileText } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import { TECH_IMAGES } from '@/lib/biofiltrosContent';

const PHOTOS = [
  { url: TECH_IMAGES.vistaIsometrica, label: 'Biofiltro' },
  { url: TECH_IMAGES.vegetacionFiltrante, label: 'Vegetación' },
  { url: TECH_IMAGES.estructuraMateriales, label: 'Materiales' },
  { url: TECH_IMAGES.biofiltrosSanGregorio, label: 'San Gregorio' },
];

export default function BiofiltrosBanner() {
  const { lang } = useLang();

  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-6 bg-cyan-600 rounded-full animate-pulse" />
          <span className="text-xs font-bold uppercase tracking-widest text-cyan-700">Proyectos en Curso · 2026</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden shadow-2xl border border-cyan-200/60"
        >
          {/* Top identity bar */}
          <div className="bg-gradient-to-r from-cyan-700 via-teal-700 to-cyan-800 px-5 sm:px-8 py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-cyan-100 text-[10px] font-bold uppercase tracking-widest leading-none mb-0.5">Santuario Ajolote · San Gregorio Atlapulco</p>
              <p className="text-white font-heading font-bold text-sm sm:text-base leading-tight truncate">Red de Biofiltros para Xochimilco</p>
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
              <h3 className="font-heading text-xl sm:text-2xl font-black text-cyan-950 leading-tight mb-2">
                Restaurar el agua,<br />
                <span className="text-cyan-600">recuperar el humedal</span>
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {lang === 'es'
                  ? 'Infraestructura ecológica de bajo costo para restaurar el agua de los canales: biofiltros, humedales artificiales y estaciones solares en San Gregorio Atlapulco.'
                  : 'Low-cost ecological infrastructure to restore canal water: biofilters, artificial wetlands and solar stations in San Gregorio Atlapulco.'}
              </p>
              <div className="flex flex-wrap gap-2 mb-5">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-700 bg-cyan-50 px-2 py-1 rounded-full border border-cyan-100">
                  <Droplets className="w-3 h-3" /> Biofiltros
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2 py-1 rounded-full border border-amber-100">
                  <Sun className="w-3 h-3" /> Energía Solar
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
                  <Leaf className="w-3 h-3" /> Restauración
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  to="/red-de-biofiltros"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-sm shadow-lg hover:shadow-cyan-500/30 hover:scale-105 transition-all"
                >
                  {lang === 'es' ? 'Ver proyecto completo' : 'View project'}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/informe-colorimetria-san-gregorio"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-lg hover:shadow-emerald-500/30 hover:scale-105 transition-all"
                >
                  <FlaskConical className="w-4 h-4" />
                  {lang === 'es' ? 'Informe Técnico' : 'Technical Report'}
                  <FileText className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Informe técnico integrado */}
          <div className="bg-gradient-to-r from-emerald-900 to-teal-900 px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <div className="w-9 h-9 rounded-lg bg-emerald-400/20 flex items-center justify-center flex-shrink-0">
                <FlaskConical className="w-4 h-4 text-emerald-300" />
              </div>
              <div className="min-w-0">
                <p className="text-emerald-200 text-[10px] font-bold uppercase tracking-widest leading-none mb-0.5">Ciencia Ciudadana · 2024–2026</p>
                <p className="text-white font-heading font-bold text-sm leading-tight truncate">
                  {lang === 'es' ? 'Informe Técnico: Tamizaje Colorimétrico San Gregorio' : 'Technical Report: Colorimetric Screening'}
                </p>
              </div>
            </div>
            <Link
              to="/informe-colorimetria-san-gregorio"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-bold text-xs whitespace-nowrap transition-all hover:scale-105"
            >
              {lang === 'es' ? 'Leer informe' : 'Read report'}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}