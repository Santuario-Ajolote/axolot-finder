import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, Droplets, ArrowRight, FileText } from 'lucide-react';

const PRIORIDADES = [
  {
    icon: Sprout,
    tone: 'emerald',
    titulo: 'Continuidad productiva 2027',
    bajada: 'Que el chile chicuarote vuelva a sembrarse',
    items: [
      'Conservación y selección de semillas',
      'Preparación de almácigos',
      'Producción de plántulas',
      'Mantenimiento de chinampas',
      'Insumos agrícolas',
      'Trabajo de los productores',
    ],
  },
  {
    icon: Droplets,
    tone: 'sky',
    titulo: 'Red de biofiltros de don Agustín',
    bajada: 'Que el agua de las chinampas siga recuperándose',
    items: [
      'Limpieza de los sistemas',
      'Infraestructura hidráulica',
      'Reposición de materiales',
      'Elementos filtrantes',
      'Seguimiento de la calidad del agua',
    ],
  },
];

const TONES = {
  emerald: {
    head: 'bg-emerald-700',
    chip: 'bg-emerald-50 text-emerald-900 border-emerald-200',
    dot: 'bg-emerald-500',
  },
  sky: {
    head: 'bg-sky-700',
    chip: 'bg-sky-50 text-sky-900 border-sky-200',
    dot: 'bg-sky-500',
  },
};

export default function DestinoIngresos() {
  return (
    <div className="space-y-3">
      {/* 100 % al proyecto */}
      <div className="flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-red-600 to-orange-600 px-3.5 py-3 shadow-md">
        <span className="font-heading text-2xl sm:text-3xl font-black text-white leading-none">100 %</span>
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-black uppercase tracking-[0.12em] text-red-100">de los ingresos</p>
          <p className="text-[11px] sm:text-xs font-semibold text-white leading-snug">
            al proyecto · sin distribución de utilidades privadas
          </p>
        </div>
      </div>

      <p className="text-sm text-slate-600 leading-relaxed">
        Nuestro objetivo es destinar los recursos disponibles a dos prioridades:
      </p>

      {/* Dos destinos */}
      <div className="grid sm:grid-cols-2 gap-3">
        {PRIORIDADES.map((p, i) => {
          const t = TONES[p.tone];
          return (
            <motion.div
              key={p.titulo}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm"
            >
              <div className={`${t.head} px-3 py-2`}>
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                    <p.icon className="w-4 h-4 text-white" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-black uppercase tracking-[0.1em] text-white/70 leading-none">
                      Prioridad {i + 1}
                    </p>
                    <p className="font-heading text-xs sm:text-sm font-bold text-white leading-tight mt-1">
                      {p.titulo}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-3">
                <p className="text-[11px] font-semibold text-slate-500 leading-snug mb-2 flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 flex-shrink-0" />
                  {p.bajada}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {p.items.map((it) => (
                    <span
                      key={it}
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-semibold leading-none ${t.chip}`}
                    >
                      <span className={`w-1 h-1 rounded-full ${t.dot}`} />
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex items-start gap-2 rounded-xl bg-slate-100 border border-slate-200 px-3 py-2.5">
        <FileText className="w-3.5 h-3.5 text-slate-600 flex-shrink-0 mt-0.5" />
        <p className="text-[11px] text-slate-700 leading-snug">
          La distribución de los recursos se documenta conforme a las necesidades reales de cada componente.
        </p>
      </div>
    </div>
  );
}