import React from 'react';
import { calcularVeredicto } from './veredictoAnual';

// Veredicto de una década de observación, cruzando las tres misiones
export default function SateliteVeredicto({ datos }) {
  const v = calcularVeredicto(datos || {});
  if (!v) return null;

  return (
    <div className="border-t border-border bg-slate-950 px-3 py-3 text-white sm:px-4">
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <p className="text-[9px] font-black uppercase tracking-[0.18em] text-emerald-300">Veredicto · qué ha pasado</p>
        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[8px] font-bold uppercase tracking-wide text-emerald-300">
          {v.confirmaciones} de 3 satélites coinciden
        </span>
      </div>

      <h3 className="mt-1 font-heading text-[17px] font-black leading-tight">{v.titular}</h3>

      <div className="mt-2 grid gap-1.5 sm:grid-cols-3">
        {v.lecturas.map((l) => (
          <div key={l.mision} className="rounded border border-white/15 bg-white/5 px-2 py-1.5">
            <p className="text-[8px] font-black uppercase tracking-[0.1em] text-white/60">{l.mision}</p>
            <p className="mt-0.5 font-heading text-[13px] font-black tabular-nums text-emerald-300">{l.cifra}</p>
            <p className="mt-0.5 text-[9px] leading-snug text-white/70">{l.detalle}</p>
          </div>
        ))}
      </div>

      <p className="mt-2 border-t border-white/15 pt-2 text-[10px] leading-snug text-white/80">{v.conclusion}</p>
    </div>
  );
}