import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { AlertCircle, ExternalLink, Satellite } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import SateliteSerie from '@/components/noticias/SateliteSerie';
import SateliteTablaAnual from '@/components/noticias/SateliteTablaAnual';

export default function OjoSatellitePanel() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['sentinel-humedal-serie'],
    queryFn: async () => {
      const response = await base44.functions.invoke('sentinelHumedal', { action: 'indices' });
      return response.data;
    },
    staleTime: 6 * 60 * 60 * 1000,
    refetchInterval: 12 * 60 * 60 * 1000,
    retry: 1,
  });

  const { data: annual, isLoading: annualLoading } = useQuery({
    queryKey: ['sentinel-humedal-anual'],
    queryFn: async () => {
      const response = await base44.functions.invoke('sentinelHumedal', { action: 'anual' });
      return response.data;
    },
    staleTime: 24 * 60 * 60 * 1000,
    retry: 1,
  });

  const updated = data?.actualizado
    ? new Date(data.actualizado).toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' })
    : null;

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-black via-emerald-950 to-lime-950 px-5 py-4 text-white sm:px-7">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/10"><Satellite className="h-5 w-5 text-lime-200" /></div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-yellow-300">Datos conectados al observatorio</p>
            <h2 className="font-heading text-xl font-black sm:text-2xl">La señal satelital</h2>
          </div>
        </div>
        <p className="text-xs text-white/70">{updated ? <>Última actualización: {updated}</> : 'Lectura de imágenes procesadas'}</p>
      </div>

      {isLoading && <div className="m-5 h-44 animate-pulse rounded-xl bg-slate-100" />}
      {!isLoading && (isError || data?.configured === false) && (
        <div className="m-5 flex gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" />
          <div>
            <p className="font-bold text-amber-950">La serie satelital no está disponible ahora.</p>
            <p className="mt-1 text-sm leading-relaxed text-amber-900/80">El módulo no muestra cifras de reserva. Cuando la conexión vuelva a responder, el gráfico se actualizará desde la API del observatorio.</p>
          </div>
        </div>
      )}

      {!isLoading && !isError && data?.configured && (
        <>
          <SateliteSerie serie={data.serie || []} />
          {annualLoading && <div className="m-5 h-28 animate-pulse rounded-xl bg-slate-100" />}
          {annual?.s2?.length > 0 && <SateliteTablaAnual s2={annual.s2} s1={annual.s1 || []} landsat={annual.landsat || []} />}
          {!annualLoading && !annual?.s2?.length && <p className="px-5 py-4 text-sm text-slate-600">La serie anual aún no devolvió datos suficientes para las tres misiones.</p>}
        </>
      )}

      <div className="grid gap-3 border-t border-slate-200 bg-[#f7f8f5] p-4 text-xs leading-relaxed text-slate-600 sm:grid-cols-2 sm:px-6">
        <p><strong className="text-slate-900">Qué representa:</strong> el API resume pixeles clasificados como agua o vegetación dentro de un polígono amplio del sistema chinampero.</p>
        <p><strong className="text-slate-900">Qué no representa:</strong> no mide profundidad, caudal, volumen bombeado ni dirección del flujo. El área actual tampoco separa PEX, Atenco y San Gregorio.</p>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 px-5 py-3 sm:px-6">
        <p className="text-[11px] text-slate-500">Sentinel-2 óptico · Sentinel-1 radar · Landsat · series procesadas por el observatorio</p>
        <a href="https://browser.dataspace.copernicus.eu/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-bold text-emerald-900 hover:underline">
          Abrir visor Copernicus <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </section>
  );
}
