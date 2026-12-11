import React from 'react';
import { Droplets, Wind, Umbrella, Sun, CloudFog } from 'lucide-react';
import { aqiInfo, aqiChip, wmo } from './climaUtils';

const Chip = ({ Icon, label, value, tone }) => (
  <div className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 ${tone}`}>
    <Icon className="h-4 w-4 flex-shrink-0 opacity-80" strokeWidth={2} />
    <div className="min-w-0 leading-tight">
      <p className="text-[9px] font-bold uppercase tracking-[0.1em] opacity-70">{label}</p>
      <p className="font-heading text-[13px] font-black leading-tight tabular-nums">{value}</p>
    </div>
  </div>
);

export default function ClimaMetricas({ zona }) {
  const hoy = zona.daily?.[0] || {};
  const manana = zona.daily?.[1] || {};
  const { Icon: IconManana } = wmo(manana.code);
  const aqi = zona.air?.aqi ?? null;
  const aire = aqiInfo(aqi);

  return (
    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
      <Chip
        Icon={Droplets}
        label="Humedad"
        value={`${zona.current.humidity ?? '—'}%`}
        tone="border-sky-200 bg-sky-50 text-sky-800"
      />
      <Chip
        Icon={Wind}
        label="Viento"
        value={`${zona.current.wind ?? '—'} km/h`}
        tone="border-teal-200 bg-teal-50 text-teal-800"
      />
      <Chip
        Icon={Umbrella}
        label="Lluvia hoy"
        value={`${hoy.rain ?? '—'}%`}
        tone="border-indigo-200 bg-indigo-50 text-indigo-800"
      />
      <Chip
        Icon={Sun}
        label="Índice UV"
        value={hoy.uv ?? '—'}
        tone="border-amber-200 bg-amber-50 text-amber-800"
      />
      <Chip
        Icon={IconManana}
        label="Mañana"
        value={`${Math.round(manana.max ?? 0)}° / ${Math.round(manana.min ?? 0)}°`}
        tone="border-violet-200 bg-violet-50 text-violet-800"
      />
      <div className={aqiChip(aqi)}>
        <CloudFog className="h-4 w-4 flex-shrink-0 opacity-80" strokeWidth={2} />
        <div className="min-w-0 leading-tight">
          <p className="text-[9px] font-bold uppercase tracking-[0.1em] opacity-70">Aire · PM2.5</p>
          <p className="font-heading text-[13px] font-black leading-tight tabular-nums">
            {zona.air?.pm25 ?? '—'} <span className="text-[10px] font-bold opacity-80">µg/m³</span>
          </p>
          <p className="text-[9px] font-bold uppercase tracking-wide">{aire.label}</p>
        </div>
      </div>
    </div>
  );
}