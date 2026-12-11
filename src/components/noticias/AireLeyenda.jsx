import React from 'react';
import AireGases from './AireGases';

const ESCALA = [
  { rango: '0 – 50', label: 'Buena', clase: 'bg-emerald-600' },
  { rango: '51 – 100', label: 'Moderada', clase: 'bg-amber-500' },
  { rango: '101 – 150', label: 'Dañina para grupos sensibles', clase: 'bg-orange-500' },
  { rango: '151 – 200', label: 'Dañina', clase: 'bg-red-600' },
  { rango: '+200', label: 'Muy dañina', clase: 'bg-purple-700' },
];

// Cómo leer los gases, las partículas y la escala del índice
export default function AireLeyenda() {
  return (
    <div className="border-t border-border bg-muted/20 px-3 py-2.5 sm:px-4">
      <p className="text-[9px] font-black uppercase tracking-[0.16em] text-foreground/70">
        Cómo leer los gases y las partículas
      </p>
      <p className="mt-1 text-[10px] leading-snug text-muted-foreground">
        El número grande de cada estación es un <span className="font-bold text-foreground">índice</span>, no una
        concentración: 100 equivale al límite que marca la norma y cada subíndice dice cuánto pesa ese contaminante
        en ese momento. El subíndice más alto es el que le pone color a la estación y nombre al problema.
      </p>

      <div className="mt-2">
        <AireGases />
      </div>

      <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1">
        {ESCALA.map((n) => (
          <span key={n.rango} className="inline-flex items-center gap-1 text-[9px] text-muted-foreground">
            <span className={`h-2 w-2 rounded-full ${n.clase}`} />
            <span className="font-bold tabular-nums text-foreground/80">{n.rango}</span>
            {n.label}
          </span>
        ))}
      </div>

      <p className="mt-1.5 text-[9px] leading-snug text-muted-foreground">
        Por qué importa aquí: el NO₂ y el SO₂ acidifican el agua del canal, el ozono quema las hojas de la vegetación
        y las partículas terminan en el fondo del humedal.
      </p>
    </div>
  );
}