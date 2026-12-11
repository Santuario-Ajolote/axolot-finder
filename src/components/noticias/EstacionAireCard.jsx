import React from 'react';
import { MapPin } from 'lucide-react';
import { waqiNivel, NOMBRE_CONTAMINANTE } from './climaUtils';
import { nivelSubindice, lecturaAire } from './aireInterpretacion';

export default function EstacionAireCard({ estacion }) {
  const nivel = waqiNivel(estacion.aqi);
  const contaminantes = (estacion.contaminantes || []).filter((c) => c.valor !== null && c.valor !== undefined);

  return (
    <div className={`rounded-lg border-2 bg-background/70 px-2.5 py-2 ${nivel.ring}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[11px] font-black uppercase leading-tight tracking-wide text-foreground">
            {estacion.nombre}
          </p>
          <p className="mt-0.5 flex items-center gap-1 text-[10px] leading-none text-muted-foreground">
            <MapPin className="h-2.5 w-2.5" />
            {estacion.distancia_km} km del humedal
          </p>
        </div>
        <span className={`flex-shrink-0 rounded-md px-1.5 py-0.5 font-heading text-[13px] font-black leading-none tabular-nums ${nivel.badge}`}>
          {estacion.aqi ?? '—'}
        </span>
      </div>

      <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
        {nivel.label}
        {estacion.dominante ? ` · ${NOMBRE_CONTAMINANTE[estacion.dominante] || estacion.dominante} dominante` : ''}
      </p>

      {contaminantes.length > 0 ? (
        <div className="mt-1.5 grid grid-cols-3 gap-1">
          {contaminantes.map((c) => {
            const sub = nivelSubindice(c.valor);
            return (
              <div key={c.clave} className={`rounded border px-1 py-0.5 text-center ${sub.borde} ${sub.fondo}`}>
                <p className="text-[8px] font-bold uppercase leading-none text-muted-foreground">{c.etiqueta}</p>
                <p className={`font-heading text-[11px] font-black leading-tight tabular-nums ${sub.texto}`}>{c.valor}</p>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="mt-1.5 text-[9px] italic text-muted-foreground">Sin desglose de contaminantes</p>
      )}

      <p className="mt-1.5 border-t border-border/60 pt-1 text-[9px] leading-snug text-muted-foreground">
        {lecturaAire(estacion)}
      </p>
    </div>
  );
}