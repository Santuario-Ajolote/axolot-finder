import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Input } from '@/components/ui/input';
import { AlertTriangle, Search, RefreshCw } from 'lucide-react';
import IncidenciaCard from './IncidenciaCard.jsx';

const SEVERITY_ORDER = { critical: 0, high: 1, moderate: 2, low: 3 };

const TYPE_LABELS = {
  alcantarilla: '🚧 Alcantarillas', drenaje: '🚽 Drenaje', contaminacion_agua: '☣️ Contaminación',
  basura: '🗑️ Basura', ruido: '🔊 Ruido', lanchas_motor: '⛵ Lanchas', violencia: '⚡ Violencia',
  tala: '🪚 Tala', invasion_suelo: '🏚️ Invasión suelo', incendio: '🔥 Incendio',
  descarga_quimica: '🧪 Descarga química', pesca_ilegal: '🎣 Pesca ilegal',
  maltrato_animal: '🐾 Maltrato', noticia_relevante: '📰 Noticia', otra: '📋 Otra',
};

export default function IncidenciasGallery() {
  const [search, setSearch] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [filterType, setFilterType] = useState('all');

  const { data: reports = [], isLoading, refetch } = useQuery({
    queryKey: ['environmental-reports-gallery'],
    queryFn: () => base44.entities.EnvironmentalReport.list('-created_date', 200),
    refetchInterval: 15000,
  });

  const filtered = reports
    .filter(r => {
      if (filterSeverity !== 'all' && r.severity_level !== filterSeverity) return false;
      if (filterType !== 'all') {
        const types = r.contamination_types || [];
        if (!types.includes(filterType)) return false;
      }
      if (search) {
        const q = search.toLowerCase();
        return (
          r.title?.toLowerCase().includes(q) ||
          r.description?.toLowerCase().includes(q) ||
          r.location?.toLowerCase().includes(q)
        );
      }
      return true;
    })
    .sort((a, b) => (SEVERITY_ORDER[a.severity_level] ?? 9) - (SEVERITY_ORDER[b.severity_level] ?? 9));

  const counts = {
    critical: reports.filter(r => r.severity_level === 'critical').length,
    high: reports.filter(r => r.severity_level === 'high').length,
    moderate: reports.filter(r => r.severity_level === 'moderate').length,
    low: reports.filter(r => r.severity_level === 'low').length,
  };

  return (
    <div className="space-y-5">
      {/* Stats / filtros por severidad */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { key: 'critical', label: 'Crítico',  color: 'bg-red-50 border-red-300 text-red-700',     dot: 'bg-red-600' },
          { key: 'high',     label: 'Alto',     color: 'bg-orange-50 border-orange-300 text-orange-700', dot: 'bg-orange-500' },
          { key: 'moderate', label: 'Moderado', color: 'bg-yellow-50 border-yellow-300 text-yellow-700', dot: 'bg-yellow-500' },
          { key: 'low',      label: 'Bajo',     color: 'bg-green-50 border-green-300 text-green-700',  dot: 'bg-green-500' },
        ].map(s => (
          <button
            key={s.key}
            onClick={() => setFilterSeverity(filterSeverity === s.key ? 'all' : s.key)}
            className={`rounded-xl border-2 p-3 text-left transition-all hover:shadow-sm ${s.color} ${filterSeverity === s.key ? 'ring-2 ring-offset-1 ring-current shadow-md' : ''}`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className={`w-2 h-2 rounded-full ${s.dot}`} />
              <span className="text-xs font-bold">{s.label}</span>
            </div>
            <p className="text-2xl font-bold">{counts[s.key]}</p>
          </button>
        ))}
      </div>

      {/* Buscador y filtro de tipo */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar por título, descripción o ubicación..."
            className="pl-9"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <select
          value={filterType}
          onChange={e => setFilterType(e.target.value)}
          className="h-9 px-3 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring"
        >
          <option value="all">Todos los tipos</option>
          {Object.entries(TYPE_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
        <button
          onClick={() => refetch()}
          className="h-9 px-3 rounded-md border border-input hover:bg-muted transition-colors flex items-center gap-2 text-sm text-muted-foreground"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Actualizar
        </button>
      </div>

      {/* Conteo resultados */}
      <p className="text-xs text-muted-foreground">
        {isLoading ? 'Cargando...' : `${filtered.length} incidencia${filtered.length !== 1 ? 's' : ''} · haz clic en cualquiera para ver el detalle completo`}
      </p>

      {/* Grid de cards */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-36 rounded-xl bg-muted animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <AlertTriangle className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p className="font-semibold">Sin incidencias que coincidan</p>
          <p className="text-sm mt-1">Intenta con otros filtros</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(report => (
            <IncidenciaCard key={report.id} report={report} />
          ))}
        </div>
      )}
    </div>
  );
}