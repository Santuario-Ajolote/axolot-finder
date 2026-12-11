import React from 'react';
import { motion } from 'framer-motion';

// Barras colorimétricas estilo tira reactiva
export function ColorimetricBar({ escala, valor, label, unidad }) {
  const idx = escala.indexOf(valor);
  const activeIdx = idx >= 0 ? idx : escala.length - 1;

  // Paleta de colores por parámetro (aproximación visual del kit)
  const paletas = {
    default: ['#e0f2fe', '#7dd3fc', '#38bdf8', '#0284c7', '#075985', '#0c4a6e'],
    cloro: ['#f0fdf4', '#bbf7d0', '#86efac', '#4ade80', '#22c55e', '#16a34a'],
    nitrato: ['#fef3c7', '#fde68a', '#fbbf24', '#f59e0b', '#d97706', '#92400e'],
    nitrito: ['#fce7f3', '#fbcfe8', '#f9a8d4', '#f472b6', '#ec4899', '#be185d'],
    metal: ['#f5f5f4', '#e7e5e4', '#d6d3d1', '#a8a29e', '#78716c', '#44403c'],
    dureza: ['#ecfdf5', '#d1fae5', '#a7f3d0', '#6ee7b7', '#34d399', '#059669'],
  };

  const paleta = label?.toLowerCase().includes('cloro') || label?.toLowerCase().includes('bromo')
    ? paletas.cloro
    : label?.toLowerCase().includes('nitrato')
    ? paletas.nitrato
    : label?.toLowerCase().includes('nitrito')
    ? paletas.nitrito
    : label?.toLowerCase().includes('dureza') || label?.toLowerCase().includes('alcalinidad') || label?.toLowerCase().includes('carbonato')
    ? paletas.dureza
    : label?.toLowerCase().includes('cromo') || label?.toLowerCase().includes('hierro') || label?.toLowerCase().includes('plomo') || label?.toLowerCase().includes('cobre') || label?.toLowerCase().includes('mercurio')
    ? paletas.metal
    : paletas.default;

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-1">
        {escala.map((v, i) => (
          <div
            key={i}
            className="flex-1 h-7 rounded-sm flex items-center justify-center text-[9px] font-bold transition-all"
            style={{
              backgroundColor: paleta[i] || paletas.default[i],
              opacity: i === activeIdx ? 1 : 0.35,
              transform: i === activeIdx ? 'scaleY(1.15)' : 'scaleY(1)',
              boxShadow: i === activeIdx ? '0 0 0 2px rgba(0,0,0,0.3)' : 'none',
            }}
          >
            {v}
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center">
        <span className="text-[10px] text-muted-foreground">0</span>
        <span className="text-xs font-bold text-foreground">
          {valor} {unidad}
        </span>
        <span className="text-[10px] text-muted-foreground">máx</span>
      </div>
    </div>
  );
}

export function ColorimetricComparison({ parametros, eventoIdx, titulo }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-5 sm:p-6"
    >
      <h4 className="font-heading text-base sm:text-lg font-bold text-emerald-900 mb-4">{titulo}</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {parametros.map((p) => (
          <div key={p.key} className="border border-emerald-100 rounded-xl p-3">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-gray-700">{p.label}</span>
              <span className="text-[10px] text-muted-foreground">Ext: {p.ext[eventoIdx]} | Int: {p.int[eventoIdx]}</span>
            </div>
            <div className="space-y-2">
              <div>
                <span className="text-[10px] text-cyan-600 font-semibold">Exterior</span>
                <ColorimetricBar escala={p.escala} valor={p.ext[eventoIdx]} label={p.label} unidad={p.unidad} />
              </div>
              <div>
                <span className="text-[10px] text-emerald-600 font-semibold">Interior</span>
                <ColorimetricBar escala={p.escala} valor={p.int[eventoIdx]} label={p.label} unidad={p.unidad} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}