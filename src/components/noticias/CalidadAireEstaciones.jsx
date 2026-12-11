import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Activity, ExternalLink, KeyRound, RefreshCw } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import EstacionAireCard from './EstacionAireCard';
import AireLeyenda from './AireLeyenda';

export default function CalidadAireEstaciones() {
  const { data, isLoading, isError, isFetching, refetch } = useQuery({
    queryKey: ['calidad-aire-estaciones'],
    queryFn: async () => {
      const res = await base44.functions.invoke('getCalidadAire', {});
      return res.data;
    },
    staleTime: 10 * 60 * 1000,
    refetchInterval: 20 * 60 * 1000,
    retry: 1,
  });

  const estaciones = data?.estaciones || [];
  const actualizado = data?.actualizado
    ? new Date(data.actualizado).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })
    : null;

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-indigo-900 via-indigo-800 to-teal-700 px-3 py-1.5 text-white sm:px-4">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4" />
          <p className="font-heading text-[13px] font-black uppercase leading-none tracking-[0.1em] sm:text-sm">
            Aire por estaciones
          </p>
          <span className="hidden text-[9px] font-semibold uppercase tracking-[0.16em] text-white/70 sm:inline">
            · SIMAT / WAQI
          </span>
        </div>
        <div className="flex items-center gap-2">
          {actualizado && (
            <span className="text-[9px] font-bold uppercase tracking-wide text-white/70">Datos {actualizado} h</span>
          )}
          <button
            onClick={() => refetch()}
            aria-label="Actualizar calidad del aire"
            className="rounded-full bg-white/15 p-1 transition hover:bg-white/25"
          >
            <RefreshCw className={`h-3 w-3 ${isFetching ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {isLoading && (
        <div className="grid gap-2 p-3 sm:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-[86px] animate-pulse rounded-lg bg-secondary" />
          ))}
        </div>
      )}

      {!isLoading && data?.configured === false && (
        <div className="flex items-start gap-2 px-3 py-3 sm:px-4">
          <KeyRound className="mt-0.5 h-4 w-4 flex-shrink-0 text-indigo-700" />
          <p className="text-[11px] leading-snug text-muted-foreground">
            Falta la llave gratuita de WAQI para leer las estaciones de monitoreo. Se solicita en{' '}
            <a
              href="https://aqicn.org/data-platform/token/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-indigo-700 underline"
            >
              aqicn.org/data-platform/token
            </a>{' '}
            y se guarda como secreto <span className="font-semibold text-foreground">WAQI_TOKEN</span>.
          </p>
        </div>
      )}

      {!isLoading && isError && (
        <div className="px-4 py-4 text-center">
          <p className="font-heading text-sm font-bold text-foreground">No pudimos leer las estaciones de aire</p>
          <p className="mt-1 text-xs text-muted-foreground">El servicio respondió con error. Intenta de nuevo en unos minutos.</p>
        </div>
      )}

      {!isLoading && data?.configured && !isError && estaciones.length === 0 && (
        <p className="px-3 py-3 text-[11px] text-muted-foreground sm:px-4">
          {data?.error ? `WAQI respondió: ${data.error}` : 'No hay estaciones reportando en este momento.'}
        </p>
      )}

      {estaciones.length > 0 && (
        <div className="grid gap-2 p-3 sm:grid-cols-2 sm:p-3.5 lg:grid-cols-3">
          {estaciones.map((e) => (
            <EstacionAireCard key={e.uid} estacion={e} />
          ))}
        </div>
      )}

      {estaciones.length > 0 && <AireLeyenda />}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/30 px-3 py-1 sm:px-4">
        <p className="text-[9px] leading-tight text-muted-foreground">
          Estaciones más cercanas al humedal · AQI y subíndices por contaminante (no concentraciones)
        </p>
        <div className="flex items-center gap-2">
          <a
            href="https://aqicn.org/map/mexico/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-[9px] font-bold uppercase tracking-wider text-primary hover:underline"
          >
            WAQI <ExternalLink className="h-2.5 w-2.5" />
          </a>
          <a
            href="https://www.aire.cdmx.gob.mx/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-[9px] font-bold uppercase tracking-wider text-primary hover:underline"
          >
            SIMAT <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </div>
      </div>
    </section>
  );
}