import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Link } from 'react-router-dom';
import { AlertTriangle, Search, MapPin, Calendar, Filter, ExternalLink } from 'lucide-react';

const INCIDENT_TYPES = [
  { value: 'alcantarilla', label: 'Alcantarillas y Drenajes', emoji: '🚧', color: 'bg-red-900 text-white' },
  { value: 'drenaje', label: 'Drenaje', emoji: '🚽', color: 'bg-gray-200 text-gray-800' },
  { value: 'contaminacion_agua', label: 'Contaminación del agua', emoji: '☣️', color: 'bg-red-100 text-red-800' },
  { value: 'basura', label: 'Basura', emoji: '🗑️', color: 'bg-amber-100 text-amber-800' },
  { value: 'ruido', label: 'Ruido', emoji: '🔊', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'lanchas_motor', label: 'Lanchas de motor', emoji: '⛵', color: 'bg-cyan-100 text-cyan-800' },
  { value: 'violencia', label: 'Violencia', emoji: '⚡', color: 'bg-purple-100 text-purple-800' },
  { value: 'tala', label: 'Tala', emoji: '🪚', color: 'bg-green-100 text-green-800' },
  { value: 'invasion_suelo', label: 'Invasión de suelo', emoji: '🏚️', color: 'bg-orange-100 text-orange-800' },
  { value: 'incendio', label: 'Incendio', emoji: '🔥', color: 'bg-orange-200 text-orange-900' },
  { value: 'descarga_quimica', label: 'Descarga química', emoji: '🧪', color: 'bg-rose-100 text-rose-800' },
  { value: 'pesca_ilegal', label: 'Pesca ilegal', emoji: '🎣', color: 'bg-teal-100 text-teal-800' },
  { value: 'maltrato_animal', label: 'Maltrato animal', emoji: '🐾', color: 'bg-pink-100 text-pink-800' },
  { value: 'noticia_relevante', label: 'Noticia relevante', emoji: '📰', color: 'bg-blue-100 text-blue-800' },
  { value: 'otra', label: 'Otra incidencia', emoji: '📋', color: 'bg-slate-100 text-slate-800' },
];

const SEVERITY_CONFIG = {
  critical: { label: 'Crítico', color: 'bg-red-600 text-white', dot: 'bg-red-600' },
  high:     { label: 'Alto',    color: 'bg-orange-500 text-white', dot: 'bg-orange-500' },
  moderate: { label: 'Moderado',color: 'bg-yellow-500 text-black', dot: 'bg-yellow-500' },
  low:      { label: 'Bajo',    color: 'bg-green-500 text-white', dot: 'bg-green-500' },
};

function getTypeInfo(value) {
  return INCIDENT_TYPES.find(t => t.value === value) || INCIDENT_TYPES[INCIDENT_TYPES.length - 1];
}

export default function IncidenciasPanel() {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterSeverity, setFilterSeverity] = useState('all');

  const { data: incidencias = [], isLoading } = useQuery({
    queryKey: ['incidencias-panel'],
    queryFn: () => base44.entities.EnvironmentalReport.list('-created_date', 500),
    refetchInterval: 15000,
  });

  const filtered = incidencias.filter(r => {
    const typeOk = filterType === 'all' || (r.contamination_types || []).includes(filterType);
    const sevOk = filterSeverity === 'all' || r.severity_level === filterSeverity;
    const searchOk = !search || 
      r.title?.toLowerCase().includes(search.toLowerCase()) ||
      r.location?.toLowerCase().includes(search.toLowerCase()) ||
      r.description?.toLowerCase().includes(search.toLowerCase());
    return typeOk && sevOk && searchOk;
  });

  const countBySeverity = {
    critical: incidencias.filter(r => r.severity_level === 'critical').length,
    high: incidencias.filter(r => r.severity_level === 'high').length,
    moderate: incidencias.filter(r => r.severity_level === 'moderate').length,
    low: incidencias.filter(r => r.severity_level === 'low').length,
  };

  return (
    <div className="space-y-5">
      {/* Header stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { key: 'critical', label: 'Críticas', count: countBySeverity.critical, bg: 'bg-red-50 border-red-200', text: 'text-red-700' },
          { key: 'high', label: 'Altas', count: countBySeverity.high, bg: 'bg-orange-50 border-orange-200', text: 'text-orange-700' },
          { key: 'moderate', label: 'Moderadas', count: countBySeverity.moderate, bg: 'bg-yellow-50 border-yellow-200', text: 'text-yellow-700' },
          { key: 'low', label: 'Bajas', count: countBySeverity.low, bg: 'bg-green-50 border-green-200', text: 'text-green-700' },
        ].map(s => (
          <button
            key={s.key}
            onClick={() => setFilterSeverity(filterSeverity === s.key ? 'all' : s.key)}
            className={`rounded-xl border p-3 text-center transition-all hover:shadow-md ${s.bg} ${filterSeverity === s.key ? 'ring-2 ring-offset-1 ring-current' : ''}`}
          >
            <p className={`text-2xl font-bold ${s.text}`}>{s.count}</p>
            <p className={`text-xs font-semibold ${s.text}`}>{s.label}</p>
          </button>
        ))}
      </div>

      {/* Buscador + Filtros */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Buscar incidencias por título, lugar o descripción..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <select
          className="px-3 py-2 border border-input rounded-lg text-sm bg-background"
          value={filterType}
          onChange={e => setFilterType(e.target.value)}
        >
          <option value="all">🔍 Todos los tipos</option>
          {INCIDENT_TYPES.map(t => (
            <option key={t.value} value={t.value}>{t.emoji} {t.label}</option>
          ))}
        </select>
        {(search || filterType !== 'all' || filterSeverity !== 'all') && (
          <button
            onClick={() => { setSearch(''); setFilterType('all'); setFilterSeverity('all'); }}
            className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground border border-border rounded-lg"
          >
            Limpiar
          </button>
        )}
      </div>

      {/* Contador de resultados */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">{filtered.length}</span> incidencia{filtered.length !== 1 ? 's' : ''} 
          {filtered.length !== incidencias.length && ` (de ${incidencias.length} totales)`}
        </p>
        <Link to="/reporte-incidencia">
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-destructive text-white text-xs font-bold hover:bg-destructive/90 transition-colors">
            <AlertTriangle className="w-3.5 h-3.5" />
            Nueva incidencia
          </button>
        </Link>
      </div>

      {/* Lista de incidencias */}
      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">Cargando incidencias...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <AlertTriangle className="w-8 h-8 mx-auto mb-2 opacity-40" />
          <p>No hay incidencias con estos filtros</p>
        </div>
      ) : (
        <AnimatePresence>
          <div className="grid sm:grid-cols-2 gap-3">
            {filtered.map((r, i) => {
              const typeInfo = getTypeInfo((r.contamination_types || [])[0]);
              const sev = SEVERITY_CONFIG[r.severity_level] || SEVERITY_CONFIG.moderate;
              return (
                <motion.div
                  key={r.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.02 }}
                  className="rounded-xl border border-border/50 bg-card hover:shadow-md transition-all p-4 space-y-2"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-2 flex-1 min-w-0">
                      <span className="text-xl flex-shrink-0 mt-0.5">{typeInfo.emoji}</span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold leading-snug line-clamp-2">{r.title}</p>
                        <span className={`inline-block text-xs px-1.5 py-0.5 rounded-full mt-0.5 ${typeInfo.color}`}>
                          {typeInfo.label}
                        </span>
                      </div>
                    </div>
                    <Badge className={`text-xs shrink-0 ${sev.color} border-0`}>
                      {sev.label}
                    </Badge>
                  </div>

                  {/* Description */}
                  {r.description && (
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">{r.description}</p>
                  )}

                  {/* Photo */}
                  {r.media_urls?.length > 0 && (
                    <img src={r.media_urls[0]} alt="" className="w-full h-28 object-cover rounded-lg border border-border/30" />
                  )}

                  {/* Footer metadata */}
                  <div className="flex items-center gap-3 pt-1 text-xs text-muted-foreground">
                    {r.location && (
                      <span className="flex items-center gap-1 min-w-0">
                        <MapPin className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate">{r.location}</span>
                      </span>
                    )}
                    {r.date_reported && (
                      <span className="flex items-center gap-1 flex-shrink-0">
                        <Calendar className="w-3 h-3" />
                        {r.date_reported}
                      </span>
                    )}
                    {r.latitude && r.longitude && (
                      <a
                        href={`https://www.google.com/maps?q=${r.latitude},${r.longitude}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-primary hover:underline flex-shrink-0 ml-auto"
                      >
                        <ExternalLink className="w-3 h-3" /> Mapa
                      </a>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </AnimatePresence>
      )}
    </div>
  );
}