import React from 'react';
import { ArrowRight, ExternalLink, Globe, Server, Search, AlertTriangle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const COLOR_MAP = {
  emerald: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  amber: 'bg-amber-100 text-amber-800 border-amber-200',
  rose: 'bg-rose-100 text-rose-800 border-rose-200',
  sky: 'bg-sky-100 text-sky-800 border-sky-200',
};

export default function MigrationTable({ rows, seccionFilter, setSeccionFilter, prioridadFilter, setPrioridadFilter }) {
  const filtered = rows.filter(r => {
    if (seccionFilter !== 'all' && r.seccion !== seccionFilter) return false;
    if (prioridadFilter !== 'all' && r.prioridad !== Number(prioridadFilter)) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Filtros */}
      <div className="flex flex-wrap gap-3 items-center">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSeccionFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${seccionFilter === 'all' ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/70'}`}
          >
            Todas las secciones
          </button>
          {['inicio', 'tours', 'idiomas', 'conservacion', 'ciencia', 'comunidad', 'legal'].map(s => (
            <button
              key={s}
              onClick={() => setSeccionFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${seccionFilter === s ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/70'}`}
            >
              {s === 'conservacion' ? 'Conservación' : s === 'ciencia' ? 'Ciencia' : s === 'comunidad' ? 'Comunidad' : s === 'legal' ? 'Legal' : s === 'tours' ? 'Tours' : s === 'idiomas' ? 'Idiomas' : 'Inicio'}
            </button>
          ))}
        </div>
        <div className="flex gap-2 ml-auto">
          <select
            value={prioridadFilter}
            onChange={(e) => setPrioridadFilter(e.target.value)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-muted border border-border text-foreground"
          >
            <option value="all">Todas las prioridades</option>
            <option value="1">Prioridad 1 (Crítica)</option>
            <option value="2">Prioridad 2 (Alta)</option>
            <option value="3">Prioridad 3 (Media)</option>
          </select>
        </div>
      </div>

      {/* Conteo */}
      <p className="text-sm text-muted-foreground">
        {filtered.length} URL{filtered.length !== 1 ? 's' : ''} en la hoja de ruta
      </p>

      {/* Tabla desktop */}
      <div className="hidden lg:block overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-3 py-3 font-semibold">URL Actual</th>
              <th className="px-3 py-3 font-semibold">Decisión</th>
              <th className="px-3 py-3 font-semibold">Nueva URL</th>
              <th className="px-3 py-3 font-semibold">Nuevo Title</th>
              <th className="px-3 py-3 font-semibold">Keyword Principal</th>
              <th className="px-3 py-3 font-semibold">Schema</th>
              <th className="px-3 py-3 font-semibold text-center">Prioridad</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filtered.map((row) => (
              <tr key={row.id} className="hover:bg-muted/30 transition-colors align-top">
                <td className="px-3 py-3 max-w-[220px]">
                  <a href={row.urlActual} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-all text-xs font-mono">
                    {row.urlActual}
                  </a>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{row.tituloActual}</p>
                </td>
                <td className="px-3 py-3">
                  <Badge variant="outline" className={COLOR_MAP[row.decision === 'conservar' ? 'emerald' : row.decision === 'fusionar' ? 'amber' : row.decision === 'eliminar' ? 'rose' : 'sky']}>
                    {row.decision === 'conservar' ? 'Conservar' : row.decision === 'fusionar' ? 'Fusionar' : row.decision === 'eliminar' ? 'Eliminar' : 'Crear'}
                  </Badge>
                  <p className="mt-1 text-xs text-muted-foreground">{row.tipo301}</p>
                </td>
                <td className="px-3 py-3 max-w-[220px]">
                  <span className="text-xs font-mono break-all text-foreground">{row.nuevaUrl}</span>
                </td>
                <td className="px-3 py-3 max-w-[260px]">
                  <p className="text-xs font-semibold text-foreground line-clamp-3">{row.nuevoTitle}</p>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{row.nuevaMeta}</p>
                </td>
                <td className="px-3 py-3">
                  <p className="text-xs font-semibold text-foreground">{row.keywordPrincipal}</p>
                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{row.keywordsSecundarias}</p>
                </td>
                <td className="px-3 py-3">
                  <span className="text-xs text-foreground">{row.schema}</span>
                </td>
                <td className="px-3 py-3 text-center">
                  <Badge variant="outline" className={COLOR_MAP[row.prioridad === 1 ? 'rose' : row.prioridad === 2 ? 'amber' : 'sky']}>
                    P{row.prioridad}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cards mobile */}
      <div className="lg:hidden space-y-4">
        {filtered.map((row) => (
          <div key={row.id} className="rounded-xl border border-border p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <a href={row.urlActual} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline break-all text-xs font-mono flex-1">
                {row.urlActual}
              </a>
              <Badge variant="outline" className={COLOR_MAP[row.prioridad === 1 ? 'rose' : row.prioridad === 2 ? 'amber' : 'sky']}>
                P{row.prioridad}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">{row.tituloActual}</p>
            <div className="flex items-center gap-2 text-xs">
              <Badge variant="outline" className={COLOR_MAP[row.decision === 'conservar' ? 'emerald' : row.decision === 'fusionar' ? 'amber' : row.decision === 'eliminar' ? 'rose' : 'sky']}>
                {row.decision === 'conservar' ? 'Conservar' : row.decision === 'fusionar' ? 'Fusionar' : row.decision === 'eliminar' ? 'Eliminar' : 'Crear'}
              </Badge>
              <span className="text-muted-foreground">{row.tipo301}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-foreground font-mono break-all">
              <ArrowRight className="w-3 h-3 shrink-0 text-emerald-600" />
              {row.nuevaUrl}
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground">{row.nuevoTitle}</p>
              <p className="mt-1 text-xs text-muted-foreground line-clamp-3">{row.nuevaMeta}</p>
            </div>
            <div className="flex flex-wrap gap-1">
              <span className="text-xs font-semibold text-foreground">{row.keywordPrincipal}</span>
            </div>
            <p className="text-xs text-muted-foreground">Schema: {row.schema}</p>
          </div>
        ))}
      </div>
    </div>
  );
}