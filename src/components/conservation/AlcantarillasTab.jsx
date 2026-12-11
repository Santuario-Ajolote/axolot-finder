import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, MapPin, Calendar, AlertCircle } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

const SEVERITY_COLORS = {
  critical: { bg: 'bg-red-600', light: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', label: '🔴 Crítico' },
  high: { bg: 'bg-orange-500', light: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', label: '🟠 Alto' },
  moderate: { bg: 'bg-yellow-500', light: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', label: '🟡 Moderado' },
  low: { bg: 'bg-green-500', light: 'bg-green-50', border: 'border-green-200', text: 'text-green-700', label: '🟢 Bajo' },
};

export default function AlcantarillasTab({ reports }) {
  const [selectedReport, setSelectedReport] = useState(null);
  const [filterSeverity, setFilterSeverity] = useState('all');

  // Filtrar solo reportes de alcantarillas y drenajes
  const alcantarillaReports = reports.filter(r => {
    const contamTypes = r.contamination_types || [];
    return contamTypes.includes('alcantarilla') || contamTypes.includes('drenaje');
  });

  // Aplicar filtro de severidad
  const filteredReports = filterSeverity === 'all' 
    ? alcantarillaReports 
    : alcantarillaReports.filter(r => r.severity_level === filterSeverity);

  const severityCounts = {
    critical: alcantarillaReports.filter(r => r.severity_level === 'critical').length,
    high: alcantarillaReports.filter(r => r.severity_level === 'high').length,
    moderate: alcantarillaReports.filter(r => r.severity_level === 'moderate').length,
    low: alcantarillaReports.filter(r => r.severity_level === 'low').length,
  };

  return (
    <div className="space-y-8">
      {/* Header principal */}
      <div className="rounded-2xl bg-gradient-to-r from-red-700 via-orange-700 to-red-800 px-6 py-6 space-y-4">
        <div className="flex items-start gap-4">
          <div className="text-5xl flex-shrink-0">🚧</div>
          <div className="flex-1">
            <h2 className="font-heading font-bold text-white text-2xl">Alcantarillas y Drenajes Ilegales</h2>
            <p className="text-red-100 text-sm mt-2">Análisis regional basado en UNAM + CIMA A.C. · Documentación: 1975–2024</p>
          </div>
        </div>
        
        {/* Estadísticas clave del análisis */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-white/15 rounded-lg p-3 text-center">
            <p className="text-xl font-bold text-yellow-300">1,373</p>
            <p className="text-xs text-red-100">Descargas visibles censadas</p>
          </div>
          <div className="bg-white/15 rounded-lg p-3 text-center">
            <p className="text-xl font-bold text-yellow-300">11,000–20,000</p>
            <p className="text-xs text-red-100">Conexiones totales estimadas</p>
          </div>
          <div className="bg-white/15 rounded-lg p-3 text-center">
            <p className="text-xl font-bold text-yellow-300">1.2–1.8M</p>
            <p className="text-xs text-red-100">Personas conectadas</p>
          </div>
        </div>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <button
          onClick={() => setFilterSeverity('all')}
          className={`rounded-lg border-2 p-3 text-center transition-all ${
            filterSeverity === 'all' 
              ? 'bg-slate-800 border-slate-600 text-white' 
              : 'bg-white border-border hover:bg-slate-50'
          }`}
        >
          <div className="text-xl mb-1">📊</div>
          <p className="text-2xl font-bold">{alcantarillaReports.length}</p>
          <p className="text-xs font-semibold">Total</p>
        </button>
        <button
          onClick={() => setFilterSeverity('critical')}
          className={`rounded-lg border-2 p-3 text-center transition-all ${
            filterSeverity === 'critical' 
              ? 'bg-red-600 border-red-700 text-white' 
              : 'bg-red-50 border-red-200 hover:bg-red-100'
          }`}
        >
          <div className="text-xl mb-1">🔴</div>
          <p className="text-2xl font-bold">{severityCounts.critical}</p>
          <p className="text-xs font-semibold">Crítico</p>
        </button>
        <button
          onClick={() => setFilterSeverity('high')}
          className={`rounded-lg border-2 p-3 text-center transition-all ${
            filterSeverity === 'high' 
              ? 'bg-orange-500 border-orange-600 text-white' 
              : 'bg-orange-50 border-orange-200 hover:bg-orange-100'
          }`}
        >
          <div className="text-xl mb-1">🟠</div>
          <p className="text-2xl font-bold">{severityCounts.high}</p>
          <p className="text-xs font-semibold">Alto</p>
        </button>
        <button
          onClick={() => setFilterSeverity('moderate')}
          className={`rounded-lg border-2 p-3 text-center transition-all ${
            filterSeverity === 'moderate' 
              ? 'bg-yellow-500 border-yellow-600 text-white' 
              : 'bg-yellow-50 border-yellow-200 hover:bg-yellow-100'
          }`}
        >
          <div className="text-xl mb-1">🟡</div>
          <p className="text-2xl font-bold">{severityCounts.moderate}</p>
          <p className="text-xs font-semibold">Moderado</p>
        </button>
        <button
          onClick={() => setFilterSeverity('low')}
          className={`rounded-lg border-2 p-3 text-center transition-all ${
            filterSeverity === 'low' 
              ? 'bg-green-600 border-green-700 text-white' 
              : 'bg-green-50 border-green-200 hover:bg-green-100'
          }`}
        >
          <div className="text-xl mb-1">🟢</div>
          <p className="text-2xl font-bold">{severityCounts.low}</p>
          <p className="text-xs font-semibold">Bajo</p>
        </button>
      </div>

      {/* Lista de reportes */}
      <div className="space-y-3">
        <h3 className="font-bold text-lg">Reportes ({filteredReports.length})</h3>
        {filteredReports.length === 0 ? (
          <div className="rounded-lg border-2 border-dashed border-border p-8 text-center text-muted-foreground">
            <AlertCircle className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No hay reportes con esta severidad</p>
          </div>
        ) : (
          <div className="grid gap-3">
            <AnimatePresence>
              {filteredReports.map((report) => {
                const severity = SEVERITY_COLORS[report.severity_level] || SEVERITY_COLORS.moderate;
                return (
                  <motion.div
                    key={report.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`rounded-xl border-2 ${severity.border} ${severity.light} overflow-hidden`}
                  >
                    <Dialog>
                      <DialogTrigger asChild>
                        <button
                          onClick={() => setSelectedReport(report)}
                          className="w-full text-left px-4 py-3 hover:opacity-80 transition-opacity"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1 flex-wrap">
                                <h4 className="font-bold text-sm leading-snug line-clamp-2">{report.title}</h4>
                                <Badge className={`${severity.bg} text-white text-xs border-0 flex-shrink-0`}>
                                  {severity.label}
                                </Badge>
                              </div>
                              <p className="text-xs text-foreground/70 flex items-center gap-1 mb-1">
                                <MapPin className="w-3 h-3" /> {report.location || 'Ubicación sin especificar'}
                              </p>
                              {report.date_reported && (
                                <p className="text-xs text-muted-foreground flex items-center gap-1">
                                  <Calendar className="w-3 h-3" /> {new Date(report.date_reported).toLocaleDateString('es-MX')}
                                </p>
                              )}
                            </div>
                          </div>
                        </button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="text-base">{report.title}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <p className="text-xs text-muted-foreground font-semibold mb-1">SEVERIDAD</p>
                            <Badge className={`${severity.bg} text-white border-0`}>{severity.label}</Badge>
                          </div>
                          {report.location && (
                            <div>
                              <p className="text-xs text-muted-foreground font-semibold mb-1">UBICACIÓN</p>
                              <p className="text-sm">{report.location}</p>
                              {report.latitude && report.longitude && (
                                <p className="text-xs text-muted-foreground mt-1">
                                  {report.latitude.toFixed(4)}, {report.longitude.toFixed(4)}
                                </p>
                              )}
                            </div>
                          )}
                          {report.description && (
                            <div>
                              <p className="text-xs text-muted-foreground font-semibold mb-1">DESCRIPCIÓN</p>
                              <p className="text-sm leading-relaxed whitespace-pre-wrap">{report.description}</p>
                            </div>
                          )}
                          {report.contamination_types?.length > 0 && (
                            <div>
                              <p className="text-xs text-muted-foreground font-semibold mb-2">TIPOS DE CONTAMINACIÓN</p>
                              <div className="flex flex-wrap gap-1">
                                {report.contamination_types.map((type) => (
                                  <Badge key={type} variant="outline" className="text-xs">
                                    {type}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                          {report.affected_areas?.length > 0 && (
                            <div>
                              <p className="text-xs text-muted-foreground font-semibold mb-2">ÁREAS AFECTADAS</p>
                              <div className="flex flex-wrap gap-1">
                                {report.affected_areas.map((area) => (
                                  <Badge key={area} variant="secondary" className="text-xs">
                                    {area}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}
                          {report.media_urls?.length > 0 && (
                            <div>
                              <p className="text-xs text-muted-foreground font-semibold mb-2">EVIDENCIA FOTOGRÁFICA</p>
                              <div className="grid grid-cols-2 gap-2">
                                {report.media_urls.map((url, i) => (
                                  <img
                                    key={i}
                                    src={url}
                                    alt="Evidencia"
                                    className="w-full h-32 object-cover rounded-lg border border-border"
                                  />
                                ))}
                              </div>
                            </div>
                          )}
                          {report.date_reported && (
                            <div className="text-xs text-muted-foreground">
                              Reportado: {new Date(report.date_reported).toLocaleDateString('es-MX')}
                            </div>
                          )}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}