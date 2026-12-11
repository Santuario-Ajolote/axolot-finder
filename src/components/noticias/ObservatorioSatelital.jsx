import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { BookOpen, ExternalLink, Eye, KeyRound } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import SateliteSerie from './SateliteSerie';
import SateliteTablaAnual from './SateliteTablaAnual';
import SateliteVeredicto from './SateliteVeredicto';
import SateliteComparacion from './SateliteComparacion';

// Observatorio satelital del humedal con Copernicus Sentinel-2
export default function ObservatorioSatelital() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['sentinel-humedal-serie'],
    queryFn: async () => {
      const res = await base44.functions.invoke('sentinelHumedal', { action: 'indices' });
      return res.data;
    },
    staleTime: 6 * 60 * 60 * 1000,
    refetchInterval: 12 * 60 * 60 * 1000,
    retry: 1,
  });

  // Serie anual comparativa de las tres misiones (Sentinel-2, Sentinel-1 y Landsat)
  const { data: anual, isLoading: cargandoAnual } = useQuery({
    queryKey: ['sentinel-humedal-anual'],
    queryFn: async () => {
      const res = await base44.functions.invoke('sentinelHumedal', { action: 'anual' });
      return res.data;
    },
    staleTime: 24 * 60 * 60 * 1000,
    retry: 1,
  });

  const actualizado = data?.actualizado
    ? new Date(data.actualizado).toLocaleDateString('es-MX', { day: '2-digit', month: 'short' })
    : null;

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-emerald-900 via-teal-800 to-sky-800 px-3 py-1.5 text-white sm:px-4">
        <div className="flex items-center gap-2">
          <Eye className="h-4 w-4" />
          <p className="font-heading text-[13px] font-black uppercase leading-none tracking-[0.1em] sm:text-sm">
            El ojo del cielo
          </p>
          <span className="hidden text-[9px] font-semibold uppercase tracking-[0.16em] text-white/70 sm:inline">
            · Observatorio satelital · Copernicus Data Space
          </span>
        </div>
        {actualizado && (
          <span className="text-[9px] font-bold uppercase tracking-wide text-white/70">Serie al {actualizado}</span>
        )}
      </div>

      {isLoading && (
        <div className="space-y-2 p-3">
          <div className="h-[170px] animate-pulse rounded bg-secondary" />
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="aspect-square animate-pulse rounded bg-secondary" />
            <div className="aspect-square animate-pulse rounded bg-secondary" />
          </div>
        </div>
      )}

      {!isLoading && data?.configured === false && (
        <div className="flex items-start gap-2 px-3 py-3 sm:px-4">
          <KeyRound className="mt-0.5 h-4 w-4 flex-shrink-0 text-emerald-800" />
          <p className="text-[11px] leading-snug text-muted-foreground">
            Falta el acceso gratuito a Copernicus Data Space para leer las imágenes Sentinel-2. Se crea un cliente
            OAuth en{' '}
            <a
              href="https://dataspace.copernicus.eu/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-emerald-800 underline"
            >
              dataspace.copernicus.eu
            </a>{' '}
            y sus credenciales se guardan como secretos{' '}
            <span className="font-semibold text-foreground">SENTINEL_CLIENT_ID</span> y{' '}
            <span className="font-semibold text-foreground">SENTINEL_CLIENT_SECRET</span>.
          </p>
        </div>
      )}

      {!isLoading && isError && (
        <div className="px-4 py-4 text-center">
          <p className="font-heading text-sm font-bold text-foreground">No pudimos leer las imágenes satelitales</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Copernicus no respondió o la cuota gratuita está agotada. Intenta de nuevo más tarde.
          </p>
        </div>
      )}

      {!isLoading && data?.configured && !isError && (
        <>
          <SateliteSerie serie={data.serie || []} />
          {cargandoAnual && <div className="h-24 animate-pulse border-t border-border bg-secondary/50" />}
          {anual?.s2?.length > 0 && (
            <SateliteTablaAnual s2={anual.s2} s1={anual.s1 || []} landsat={anual.landsat || []} />
          )}
          {anual?.s2?.length > 0 && <SateliteVeredicto datos={anual} />}
          <SateliteComparacion mision="s2" />
          <SateliteComparacion mision="s1" />
          <SateliteComparacion mision="landsat" />
        </>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-muted/30 px-3 py-1 sm:px-4">
        <p className="text-[9px] leading-tight text-muted-foreground">
          Polígono chinampero de Xochimilco · pixeles sin nubes · NDWI para agua y NDVI para vegetación
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/satelite"
            className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider text-emerald-900 hover:underline"
          >
            Leer la investigación <BookOpen className="h-2.5 w-2.5" />
          </Link>
          <a
            href="https://browser.dataspace.copernicus.eu/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-[9px] font-bold uppercase tracking-wider text-primary hover:underline"
          >
            Abrir visor <ExternalLink className="h-2.5 w-2.5" />
          </a>
        </div>
      </div>
    </section>
  );
}