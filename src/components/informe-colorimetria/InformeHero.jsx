import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FlaskConical, MapPin, Calendar, FileText, ArrowRight, Download } from 'lucide-react';
import { INFORME_META, EVENTOS } from '@/lib/informeColorimetriaContent';

export default function InformeHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-900 to-cyan-950 text-white print:bg-emerald-50 print:text-emerald-950">
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      <div className="absolute top-10 right-10 w-72 h-72 bg-emerald-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 bg-emerald-400/20 backdrop-blur-sm rounded-full px-4 py-1.5 mb-5 border border-emerald-400/30">
            <FlaskConical className="w-4 h-4 text-emerald-300" />
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-200">Ciencia Ciudadana · Informe Técnico</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4">
            {INFORME_META.titulo}
          </h1>
          <p className="text-base sm:text-lg text-emerald-100/90 leading-relaxed max-w-3xl mb-6">
            {INFORME_META.subtitulo}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-8">
            <InfoCard icon={Calendar} label="Periodo" value="2024–2026" />
            <InfoCard icon={MapPin} label="Zona" value="San Gregorio Atlapulco" />
            <InfoCard icon={FlaskConical} label="Sistema" value="Biofiltros BF-SG-01" />
            <InfoCard icon={FileText} label="Muestras" value="18 registros" />
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/acciones-2026"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm sm:text-base"
            >
              <ArrowRight className="w-5 h-5" />
              Volver a Acciones 2026
            </Link>
          </div>
        </motion.div>

        {/* Timeline de eventos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-10 sm:mt-12"
        >
          <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-300 mb-4">Eventos de muestreo</h3>
          <div className="flex flex-wrap gap-2">
            {EVENTOS.map((ev) => (
              <div
                key={ev.id}
                className={`flex flex-col items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-xl border ${
                  ev.temporada === 'lluvia'
                    ? 'bg-cyan-500/20 border-cyan-400/40'
                    : 'bg-amber-500/20 border-amber-400/40'
                } backdrop-blur-sm`}
              >
                <span className="text-xs font-bold text-white">{ev.etiqueta}</span>
                <span className="text-[10px] text-emerald-200/70 text-center leading-tight mt-0.5">{ev.fecha}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-3 text-xs">
            <span className="flex items-center gap-1.5 text-cyan-200">● Lluvia</span>
            <span className="flex items-center gap-1.5 text-amber-200">● Sequía</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function InfoCard({ icon: Icon, label, value }) {
  return (
    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 sm:p-4 border border-white/15">
      <Icon className="w-4 h-4 text-emerald-300 mb-1.5" />
      <p className="text-[10px] uppercase tracking-wider text-emerald-200/70">{label}</p>
      <p className="text-xs sm:text-sm font-bold text-white leading-tight">{value}</p>
    </div>
  );
}