import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, Filter, Waves, Fish, ArrowDown, Sparkles, ClipboardCheck } from 'lucide-react';

const CADENA = [
  {
    icon: Sprout,
    tone: 'bg-emerald-600',
    titulo: 'Chinampa productiva',
    texto: 'Don Agustín siembra chile chicuarote y mantiene viva la tierra chinampera.',
  },
  {
    icon: Filter,
    tone: 'bg-sky-600',
    titulo: 'Red de biofiltros',
    texto: 'Filtración biológica que mejora el agua de los canales de San Gregorio Atlapulco.',
  },
  {
    icon: Waves,
    tone: 'bg-cyan-600',
    titulo: 'Agua para riego',
    texto: 'El agua que pasa por el sistema abastece los cultivos de la chinampa.',
  },
  {
    icon: Fish,
    tone: 'bg-teal-700',
    titulo: 'Humedal con vida',
    texto: 'Canales funcionales y agua de mejor calidad: condiciones para el ajolote.',
  },
];

const MANTENIMIENTO = ['Limpieza periódica', 'Infraestructura hidráulica', 'Reposición de materiales', 'Vegetación filtrante', 'Calidad del agua'];

export default function AguaChinampa() {
  return (
    <div className="space-y-3">
      <p className="text-sm text-slate-600 leading-relaxed">
        La agricultura chinampera depende del agua de sus canales. Cuando esa agua presenta contaminación, se comprometen las
        condiciones ambientales en las que se desarrollan los cultivos y la biodiversidad acuática.
      </p>

      {/* Cadena chinampa → biofiltro → agua → humedal */}
      <div className="rounded-2xl border border-slate-200 bg-gradient-to-b from-sky-50 to-white p-3 sm:p-4 shadow-sm">
        <p className="text-[10px] font-black uppercase tracking-[0.14em] text-sky-800 mb-3 text-center">
          Un mismo sistema de agua
        </p>

        <div className="space-y-1">
          {CADENA.map((n, i) => (
            <div key={n.titulo}>
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className="flex items-start gap-2.5 rounded-xl bg-white border border-slate-200 px-2.5 py-2 shadow-sm"
              >
                <span className={`w-8 h-8 rounded-lg ${n.tone} flex items-center justify-center flex-shrink-0`}>
                  <n.icon className="w-4 h-4 text-white" />
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-xs sm:text-sm font-bold text-slate-900 leading-tight">{n.titulo}</p>
                  <p className="text-[11px] text-slate-600 leading-snug mt-0.5">{n.texto}</p>
                </div>
              </motion.div>
              {i < CADENA.length - 1 && (
                <div className="flex justify-center py-0.5">
                  <ArrowDown className="w-3.5 h-3.5 text-sky-500" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Dos objetivos que se integran */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-1.5">
        <div className="rounded-xl bg-emerald-700 px-2.5 py-3 text-center">
          <Sprout className="w-4 h-4 text-emerald-200 mx-auto mb-1" />
          <p className="text-[11px] font-bold text-white leading-tight">Producir alimentos</p>
        </div>
        <div className="flex items-center justify-center px-0.5">
          <span className="font-heading text-lg font-black text-slate-400">+</span>
        </div>
        <div className="rounded-xl bg-sky-700 px-2.5 py-3 text-center">
          <Waves className="w-4 h-4 text-sky-200 mx-auto mb-1" />
          <p className="text-[11px] font-bold text-white leading-tight">Recuperar el agua</p>
        </div>
      </div>
      <p className="text-[11px] text-slate-600 leading-snug text-center px-2">
        Dos objetivos que habitualmente se trabajan por separado. En las chinampas de don Agustín forman parte del mismo sistema:
        el agua que pasa por la biofiltración abastece el riego.
      </p>

      {/* Mantenimiento del sistema */}
      <div className="rounded-2xl border border-sky-200 bg-white p-3">
        <p className="text-[10px] font-black uppercase tracking-[0.12em] text-sky-800 mb-2 flex items-center gap-1.5">
          <Sparkles className="w-3 h-3" />
          El biofiltro requiere mantenimiento
        </p>
        <div className="flex flex-wrap gap-1.5">
          {MANTENIMIENTO.map((m) => (
            <span
              key={m}
              className="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-2 py-1 text-[10px] font-semibold text-sky-900 leading-none"
            >
              {m}
            </span>
          ))}
        </div>
      </div>

      {/* Monitoreo */}
      <div className="flex items-start gap-2 rounded-xl bg-slate-800 px-3 py-2.5">
        <ClipboardCheck className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-[0.1em] text-amber-300 leading-none mb-1">
            Monitoreos exploratorios · 2024–2026
          </p>
          <p className="text-[11px] text-slate-200 leading-snug">
            Santuario Ajolote y CIMA A.C. han identificado diferencias favorables en determinados indicadores entre puntos exteriores y
            sectores interiores del sistema. Son antecedentes de seguimiento ambiental que deben complementarse con análisis confirmatorios.
          </p>
        </div>
      </div>
    </div>
  );
}