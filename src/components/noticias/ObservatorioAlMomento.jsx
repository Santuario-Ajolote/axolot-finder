import React from 'react';
import { Activity, CloudSun, Satellite } from 'lucide-react';
import ClimaXochimilcoBanner from './ClimaXochimilcoBanner';
import CalidadAireEstaciones from './CalidadAireEstaciones';
import ObservatorioSatelital from './ObservatorioSatelital';

// Banner único del Observatorio del Humedal: tiempo, aire y satélite en una sola pieza
export default function ObservatorioAlMomento() {
  const hoy = new Date().toLocaleDateString('es-MX', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return (
    <section className="overflow-hidden rounded-lg border-2 border-foreground/80 bg-card shadow-sm">
      <div className="bg-gradient-to-r from-emerald-950 via-teal-900 to-sky-900 px-3 py-3 text-white sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[9px] font-black uppercase tracking-[0.24em] text-white/70">
            Observatorio del Humedal · Xochimilco
          </p>
          <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-white">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
            Al momento
          </span>
        </div>

        <h2 className="mt-1.5 font-heading text-[23px] font-black leading-[1.02] tracking-tight sm:text-[31px]">
          El tiempo, la contaminación y el satélite al momento
        </h2>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[9px] font-bold uppercase tracking-[0.14em] text-white/70">
          <span className="capitalize">{hoy}</span>
          <span className="inline-flex items-center gap-1">
            <CloudSun className="h-3 w-3" /> Tiempo
          </span>
          <span className="inline-flex items-center gap-1">
            <Activity className="h-3 w-3" /> Aire
          </span>
          <span className="inline-flex items-center gap-1">
            <Satellite className="h-3 w-3" /> Satélite
          </span>
        </div>
      </div>

      {/* Módulos en vivo, sin marcos propios para que lean como secciones del mismo banner */}
      <div className="divide-y divide-border [&>section]:rounded-none [&>section]:border-0 [&>section]:shadow-none">
        <ClimaXochimilcoBanner />
        <CalidadAireEstaciones />
        <ObservatorioSatelital />
      </div>
    </section>
  );
}