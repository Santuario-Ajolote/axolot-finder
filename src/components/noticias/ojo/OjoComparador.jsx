import React, { useState } from 'react';
import { Image, Info } from 'lucide-react';
import SateliteComparacion from '@/components/noticias/SateliteComparacion';

const MISSIONS = [
  { key: 's2', label: 'Sentinel-2 · agua y vegetación', window: 'ventana de 7 días' },
  { key: 's1', label: 'Sentinel-1 · radar', window: 'ventana de 12 días' },
  { key: 'landsat', label: 'Landsat 8/9 · archivo óptico', window: 'ventana de 20 días' },
];

export default function OjoComparador() {
  const [mission, setMission] = useState('s2');
  const selected = MISSIONS.find((item) => item.key === mission);

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-end justify-between gap-4 bg-[#102d2b] px-5 py-5 text-white sm:px-7">
        <div>
          <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-lime-200"><Image className="h-4 w-4" /> Visor de escenas</p>
          <h2 className="mt-2 font-heading text-2xl font-black">Compara una fecha con otra</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">Elige una misión y revisa cómo cambian los colores clasificados en dos periodos. Usa fechas de la misma temporada para reducir el efecto estacional.</p>
        </div>
        <label className="min-w-[240px] text-[10px] font-black uppercase tracking-wide text-white/70">
          Colección
          <select value={mission} onChange={(event) => setMission(event.target.value)} className="mt-1 block w-full rounded-lg border border-white/20 bg-[#173e39] px-3 py-2.5 text-sm font-bold text-white">
            {MISSIONS.map((item) => <option key={item.key} value={item.key}>{item.label}</option>)}
          </select>
        </label>
      </div>
      <SateliteComparacion key={mission} mision={mission} />
      <div className="flex gap-2 border-t border-slate-200 bg-amber-50 px-5 py-3 text-xs leading-relaxed text-amber-950 sm:px-7">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <p><strong>Ventana de búsqueda:</strong> {selected?.window}. La fecha elegida es el centro de búsqueda; el servicio selecciona una escena disponible dentro de esa ventana. Antes de citarla como una adquisición exacta, hay que guardar y verificar la fecha y el identificador del producto.</p>
      </div>
    </section>
  );
}
