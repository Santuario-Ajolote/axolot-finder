import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { fmtFecha, hoyISO, SATELITES } from './sateliteConfig';

// Vista satelital para una fecha objetivo; el servicio procesa una ventana temporal por sensor.
export default function SateliteImagen({
  titulo,
  fecha,
  onFecha,
  min = '2017-01-01',
  max = hoyISO(),
  coleccion = 's2',
  etiqueta = 'Sentinel-2',
  grande = false,
}) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['sentinel-imagen', coleccion, fecha],
    queryFn: async () => {
      const res = await base44.functions.invoke('sentinelHumedal', { action: 'imagen', fecha, coleccion });
      return res.data;
    },
    staleTime: 24 * 60 * 60 * 1000,
    retry: 1,
    enabled: Boolean(fecha),
  });

  const ventana = SATELITES.find((item) => item.key === coleccion)?.dias ?? 0;

  return (
    <figure className="overflow-hidden rounded-md border border-border bg-background">
      <div
        className={`flex items-center justify-between gap-1 border-b border-border bg-muted/40 px-2 ${
          grande ? 'py-1.5' : 'py-1'
        }`}
      >
        <span
          className={`font-black uppercase tracking-[0.14em] text-muted-foreground ${
            grande ? 'text-[10px]' : 'text-[9px]'
          }`}
        >
          {titulo}
        </span>
        <input
          type="date"
          value={fecha}
          max={max}
          min={min}
          onChange={(e) => onFecha(e.target.value)}
          className={`rounded border border-border bg-background px-1 py-0.5 tabular-nums text-foreground ${
            grande ? 'text-[11px]' : 'text-[10px]'
          }`}
        />
      </div>

      <div className="relative aspect-square bg-muted">
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
            <Loader2 className="h-4 w-4 animate-spin text-primary" />
            <span className="text-[9px] text-muted-foreground">Consultando imagen</span>
          </div>
        )}

        {!isLoading && data?.imagen && (
          <img src={data.imagen} alt={`Vista satelital de Xochimilco, fecha objetivo ${fmtFecha(fecha)}; adquisición exacta no confirmada`} className="h-full w-full object-cover" />
        )}

        {!isLoading && !data?.imagen && (
          <div className="absolute inset-0 flex items-center justify-center px-3 text-center">
            <span className="text-[10px] text-muted-foreground">
              {isError ? 'Copernicus no respondió para esa fecha' : 'Sin escena disponible en esa fecha'}
            </span>
          </div>
        )}
      </div>

      <figcaption
        className={`px-2 py-1 leading-tight text-muted-foreground ${grande ? 'text-[10px]' : 'text-[9px]'}`}
      >
        {etiqueta} · fecha objetivo {fmtFecha(fecha)} · búsqueda ±{ventana} días
      </figcaption>
    </figure>
  );
}