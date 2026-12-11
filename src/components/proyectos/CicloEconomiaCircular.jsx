import React from 'react';
import { motion } from 'framer-motion';
import { Sprout, Wheat, Droplets, Scissors, ChefHat, Store, Coins, Heart, RotateCcw } from 'lucide-react';

const TONES = {
  earth: { chip: 'bg-emerald-600', soft: 'bg-emerald-50 border-emerald-200' },
  water: { chip: 'bg-sky-600', soft: 'bg-sky-50 border-sky-200' },
  harvest: { chip: 'bg-amber-500', soft: 'bg-amber-50 border-amber-200' },
  kitchen: { chip: 'bg-red-600', soft: 'bg-red-50 border-red-200' },
  market: { chip: 'bg-orange-600', soft: 'bg-orange-50 border-orange-200' },
  money: { chip: 'bg-indigo-600', soft: 'bg-indigo-50 border-indigo-200' },
  care: { chip: 'bg-teal-700', soft: 'bg-teal-50 border-teal-200' },
};

const ETAPAS = [
  {
    icon: Sprout,
    titulo: 'Semilla',
    texto: 'Es nuestro punto de partida. Conservarla permite recuperar la diversidad genética del chile chicuarote.',
    tone: 'earth',
  },
  {
    icon: Wheat,
    titulo: 'Chinampa',
    texto: 'Hace posible su cultivo y mantiene activa una práctica agrícola tradicional.',
    tone: 'earth',
  },
  {
    icon: Droplets,
    titulo: 'Agua de biofiltros',
    texto: 'Infraestructura que buscamos mantener y mejorar para una producción agrícola ambientalmente responsable.',
    tone: 'water',
  },
  {
    icon: Scissors,
    titulo: 'Cosecha',
    texto: 'El resultado del trabajo de los productores y de las familias chinamperas.',
    tone: 'harvest',
  },
  {
    icon: ChefHat,
    titulo: 'Cocina tradicional',
    texto: 'Permite transformar el chile en una salsa artesanal con valor agregado.',
    tone: 'kitchen',
  },
  {
    icon: Store,
    titulo: 'Comercialización solidaria',
    texto: 'Convierte ese alimento en ingresos para el proyecto.',
    tone: 'market',
  },
  {
    icon: Coins,
    titulo: 'Reinversión',
    texto: 'Prepara la siguiente temporada agrícola, mantiene los biofiltros y continúa el trabajo comunitario.',
    tone: 'money',
  },
  {
    icon: Heart,
    titulo: 'Conservación',
    texto: 'El resultado que buscamos fortalecer cada vez que este ciclo vuelve a repetirse.',
    tone: 'care',
  },
];

export default function CicloEconomiaCircular() {
  return (
    <div className="rounded-3xl overflow-hidden border border-emerald-100 bg-gradient-to-br from-emerald-50/70 via-white to-sky-50/60 p-3 sm:p-5">
      {/* Encabezado del ciclo */}
      <div className="flex items-center justify-between gap-2 mb-4 px-1">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-xl bg-emerald-700 text-white flex items-center justify-center shadow-sm">
            <RotateCcw className="w-4 h-4" />
          </span>
          <div>
            <p className="font-heading text-sm sm:text-base font-black text-slate-900 leading-none">
              El ciclo, etapa por etapa
            </p>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-emerald-700 mt-1">
              8 etapas · un solo proyecto
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1 bg-white border border-emerald-200 text-emerald-700 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full">
          Semilla → agua → vida
        </span>
      </div>

      {/* Etapas */}
      <div className="space-y-0">
        {ETAPAS.map((e, i) => {
          const t = TONES[e.tone];
          const ultimo = i === ETAPAS.length - 1;
          return (
            <motion.div
              key={e.titulo}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="flex gap-2.5 sm:gap-3"
            >
              {/* Riel + número */}
              <div className="flex flex-col items-center flex-shrink-0 w-7">
                <span className={`w-7 h-7 rounded-full ${t.chip} text-white text-[10px] font-black flex items-center justify-center shadow-sm ring-2 ring-white`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {!ultimo && <span className="w-px flex-1 bg-gradient-to-b from-emerald-300 to-sky-300 my-0.5" />}
              </div>

              {/* Tarjeta de la etapa */}
              <div className={`flex-1 min-w-0 mb-2 rounded-2xl border bg-white/95 px-2.5 py-2 shadow-sm ${t.soft}`}>
                <div className="flex items-start gap-2">
                  <span className={`w-6 h-6 rounded-lg ${t.chip} text-white flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <e.icon className="w-3.5 h-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-xs sm:text-sm font-bold text-slate-900 leading-tight">
                      {e.titulo}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-600 leading-snug mt-0.5">{e.texto}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Cierre del ciclo */}
      <div className="mt-1 flex items-center gap-2 rounded-2xl border-2 border-dashed border-emerald-300 bg-white/80 px-3 py-2.5">
        <span className="w-7 h-7 rounded-full bg-emerald-700 text-white flex items-center justify-center flex-shrink-0">
          <RotateCcw className="w-3.5 h-3.5" />
        </span>
        <p className="text-[11px] sm:text-xs font-bold text-emerald-900 leading-snug">
          Cada botella vendida regresa al territorio y vuelve a empezar el ciclo:{' '}
          <span className="font-black">semilla, agua y vida.</span>
        </p>
      </div>
    </div>
  );
}