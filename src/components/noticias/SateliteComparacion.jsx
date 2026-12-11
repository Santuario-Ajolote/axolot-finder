import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import SateliteImagen from './SateliteImagen';
import { SATELITES, LECTURA_COMPARACION, hoyISO } from './sateliteConfig';

// Franja de cada misión (clases literales para que Tailwind no las purgue)
const FRANJA = {
  s2: 'from-sky-900 via-sky-800 to-teal-700',
  s1: 'from-slate-900 via-slate-800 to-slate-700',
  landsat: 'from-emerald-900 via-emerald-800 to-teal-800',
};

// Comparación de una misión: misma escena antes y hoy, más cómo leerla
export default function SateliteComparacion({ mision }) {
  const sat = SATELITES.find((s) => s.key === mision);
  const lectura = LECTURA_COMPARACION[mision] || [];
  const [antes, setAntes] = useState(sat.base);
  const [ahora, setAhora] = useState(hoyISO());
  const etiqueta = `${sat.nombre} · ${sat.detalle}`;

  return (
    <div className="border-t border-border">
      <div
        className={`flex flex-wrap items-center justify-between gap-1 bg-gradient-to-r ${FRANJA[mision]} px-2.5 py-1 text-white`}
      >
        <p className="text-[9px] font-black uppercase leading-none tracking-[0.14em]">
          {sat.nombre} — comparación
        </p>
        <span className="inline-flex items-center gap-1 text-[9px] font-semibold text-white/70">
          {sat.detalle} <ArrowRight className="h-2.5 w-2.5" /> hoy
        </span>
      </div>

      <div className="grid gap-2 p-2.5 sm:grid-cols-2">
        <SateliteImagen
          titulo="Antes"
          etiqueta={etiqueta}
          coleccion={sat.key}
          fecha={antes}
          min={sat.desde}
          max={hoyISO()}
          onFecha={(f) => setAntes(f || sat.base)}
          grande
        />
        <SateliteImagen
          titulo="Hoy"
          etiqueta={etiqueta}
          coleccion={sat.key}
          fecha={ahora}
          min={sat.desde}
          max={hoyISO()}
          onFecha={setAhora}
          grande
        />
      </div>

      <div className="border-t border-border px-2.5 py-2">
        <p className="mb-1 text-[9px] font-black uppercase tracking-wide text-foreground/70">
          Cómo leer esta comparación
        </p>
        <div className="space-y-1">
          {lectura.map((l) => (
            <p key={l.titulo} className="text-[10px] leading-snug text-muted-foreground">
              <span className="font-bold text-foreground">{l.titulo}. </span>
              {l.texto}
            </p>
          ))}
        </div>

        <div className="mt-1.5 grid gap-1 sm:grid-cols-2">
          {sat.leyenda.map((l) => (
            <span key={l.label} className="flex items-start gap-1 text-[9px] leading-tight text-muted-foreground">
              <span
                className="mt-0.5 h-2.5 w-2.5 flex-shrink-0 rounded-sm border border-black/10"
                style={{ backgroundColor: l.color }}
              />
              {l.label}
            </span>
          ))}
        </div>

        <p className="mt-1.5 text-[9px] leading-tight text-muted-foreground">Copernicus Data Space · {sat.nota}</p>
      </div>
    </div>
  );
}