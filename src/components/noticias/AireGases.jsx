import React from 'react';
import { CONTAMINANTE_INFO } from './aireInterpretacion';

// Qué es cada gas o partícula del aire y de dónde viene en Xochimilco
export default function AireGases() {
  return (
    <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
      {Object.entries(CONTAMINANTE_INFO).map(([clave, info]) => (
        <div key={clave} className="rounded border border-border bg-background px-1.5 py-1">
          <p className="font-heading text-[11px] font-black leading-none text-foreground">{info.nombre}</p>
          <p className="mt-0.5 text-[9px] leading-snug text-muted-foreground">{info.que}</p>
          <p className="mt-0.5 text-[9px] leading-snug text-foreground/60">Viene de: {info.fuente}</p>
        </div>
      ))}
    </div>
  );
}