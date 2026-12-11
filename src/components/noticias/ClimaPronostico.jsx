import React from 'react';
import { Droplet } from 'lucide-react';
import { wmo, iconColor, horaCorta } from './climaUtils';

export default function ClimaPronostico({ zona }) {
  const hourly = (zona.hourly || []).slice(0, 10);

  return (
    <div className="flex items-stretch gap-1 overflow-x-auto bg-gradient-to-r from-sky-50 via-cyan-50 to-amber-50/60 px-3 py-2 sm:px-4">
      <p className="mr-1 flex-shrink-0 self-center text-[9px] font-black uppercase leading-tight tracking-[0.14em] text-sky-900/60">
        Próximas
        <br />
        horas
      </p>
      {hourly.map((h, i) => {
        const { Icon } = wmo(h.code);
        return (
          <div
            key={h.time}
            className={`flex w-[50px] flex-shrink-0 flex-col items-center rounded-md bg-background/70 py-1 ${
              i === 0 ? 'ring-1 ring-sky-300' : ''
            }`}
          >
            <span className="text-[9px] font-bold uppercase tracking-wide text-muted-foreground">
              {i === 0 ? 'Ahora' : horaCorta(h.time)}
            </span>
            <Icon className={`my-0.5 h-4 w-4 ${iconColor(h.code)}`} strokeWidth={2} />
            <span className="font-heading text-[12px] font-black leading-none tabular-nums">
              {Math.round(h.temp ?? 0)}°
            </span>
            <span className="flex items-center gap-0.5 text-[9px] font-bold text-sky-700">
              <Droplet className="h-2.5 w-2.5" />
              {h.rain ?? 0}%
            </span>
          </div>
        );
      })}
    </div>
  );
}