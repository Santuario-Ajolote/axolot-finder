import React from 'react';
import { Plus, RefreshCw } from 'lucide-react';
import NewsMonitor from './NewsMonitor';

// Cabecera de periódico: fecha, nombre, contador de notas y ticker
export default function Masthead({ total = 0, count24h = 0, items = [], lastUpdate, isFetching, onRefresh, onAdd }) {
  const hoy = new Date().toLocaleDateString('es-MX', {
    weekday: 'long', day: '2-digit', month: 'long', year: 'numeric',
  });

  return (
    <header className="border-b-2 border-foreground/20 pb-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
        <span className="capitalize">{hoy}</span>
        <span className="hidden sm:inline">Xochimilco · Ciudad de México</span>
        <span className="inline-flex items-center gap-1.5 text-primary">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
          </span>
          Edición digital continua
        </span>
      </div>

      <div className="py-5 text-center sm:py-7">
        <p className="text-[10px] font-bold uppercase tracking-[0.38em] text-red-600">Santuario Ajolote · CIMA A.C.</p>
        <h1 className="mt-2 font-heading text-4xl font-black leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          La Voz del Humedal
        </h1>
        <div className="mx-auto mt-3 flex max-w-xl items-center gap-3">
          <span className="h-px flex-1 bg-border" />
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Periodismo del ajolote y Xochimilco
          </p>
          <span className="h-px flex-1 bg-border" />
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-border pt-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded-sm bg-primary px-2.5 py-1 font-bold uppercase tracking-wider text-primary-foreground">
            {total} nota{total === 1 ? '' : 's'} en el archivo
          </span>
          <span className="font-medium text-muted-foreground">
            {count24h} publicada{count24h === 1 ? '' : 's'} en las últimas 24 h
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onAdd}
            className="inline-flex items-center gap-1.5 rounded-sm bg-foreground px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-background transition hover:opacity-90"
          >
            <Plus className="h-3.5 w-3.5" /> Agregar noticia
          </button>
          <button
            onClick={onRefresh}
            disabled={isFetching}
            className="inline-flex items-center gap-1.5 rounded-sm border border-border px-3 py-2 text-xs font-semibold text-muted-foreground transition hover:bg-muted disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isFetching ? 'animate-spin' : ''}`} /> Actualizar
          </button>
        </div>
      </div>

      <div className="mt-3">
        <NewsMonitor items={items} count24h={count24h} lastUpdate={lastUpdate} />
      </div>
    </header>
  );
}