import React from 'react';
import { Search, X } from 'lucide-react';

export default function HemerotecaIndice({ total, meses, mes, onMes, search, onSearch, resultados }) {
  const buscando = search.trim().length > 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2 border-b-2 border-foreground/80 pb-2">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">Archivo completo</p>
          <h2 className="font-heading text-2xl font-black uppercase leading-none tracking-tight text-foreground sm:text-3xl">
            Hemeroteca
          </h2>
        </div>
        <p className="text-right">
          <span className="font-heading text-3xl font-black leading-none text-foreground">{total}</span>
          <span className="ml-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
            notas publicadas
          </span>
        </p>
      </div>

      <div className="relative">
        <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Buscar por titular, tema, fuente o autor…"
          aria-label="Buscar en la hemeroteca"
          className="w-full border-0 border-b border-foreground/40 bg-transparent py-2.5 pl-7 pr-8 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary"
        />
        {buscando && (
          <button
            onClick={() => onSearch('')}
            aria-label="Limpiar búsqueda"
            className="absolute right-0 top-1/2 -translate-y-1/2 rounded-sm p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          {buscando
            ? `${resultados} ${resultados === 1 ? 'resultado' : 'resultados'} para «${search.trim()}»`
            : 'Orden cronológico: de la más reciente a la más antigua'}
        </p>
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
          {meses.length} {meses.length === 1 ? 'mes' : 'meses'} en el archivo
        </p>
      </div>

      <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
        <button
          onClick={() => onMes('all')}
          className={`shrink-0 rounded-sm px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition ${
            mes === 'all' ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground hover:bg-muted/70'
          }`}
        >
          Todas · {total}
        </button>
        {meses.map((m) => (
          <button
            key={m.key}
            onClick={() => onMes(m.key)}
            className={`shrink-0 rounded-sm px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition ${
              mes === m.key ? 'bg-foreground text-background' : 'bg-muted text-muted-foreground hover:bg-muted/70'
            }`}
          >
            {m.label} · {m.count}
          </button>
        ))}
      </div>
    </div>
  );
}