import React, { useState } from 'react';
import '@/lib/leafletSetup';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Filter, MapPin } from 'lucide-react';
import { INCIDENT_TYPES, getSeverity, getTypeInfo } from '@/lib/incidentes';

export default function IncidenciasPanel({ incidencias = [] }) {
  const [filterType, setFilterType] = useState('all');
  const [filterDate, setFilterDate] = useState('');

  const filtered = incidencias.filter((r) => {
    const typeOk = filterType === 'all' || (r.contamination_types || []).includes(filterType);
    const dateOk = !filterDate || (r.date_reported || '').startsWith(filterDate);
    return typeOk && dateOk;
  });

  const validCoords = filtered.filter((r) => r.latitude && r.longitude);

  return (
    <div className="space-y-4">
      {/* Filtros */}
      <div className="flex flex-wrap items-center gap-2">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <select
          className="rounded-lg border border-input bg-background px-3 py-1.5 text-sm"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">Todos los tipos</option>
          {INCIDENT_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.emoji} {t.label}
            </option>
          ))}
        </select>
        <Input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="w-auto text-sm"
        />
        {(filterType !== 'all' || filterDate) && (
          <button
            onClick={() => {
              setFilterType('all');
              setFilterDate('');
            }}
            className="text-xs text-muted-foreground underline hover:text-foreground"
          >
            Limpiar
          </button>
        )}
      </div>

      {/* Mapa */}
      <div className="overflow-hidden rounded-2xl border border-border/50 shadow-lg" style={{ height: 400 }}>
        <MapContainer center={[19.285, -99.055]} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {validCoords.map((r) => {
            const typeInfo = getTypeInfo((r.contamination_types || [])[0]);
            const sev = getSeverity(r.severity_level);
            const bgColor = sev.color;
            const icon = L.divIcon({
              className: 'custom-icon',
              html: `<div style="background:${bgColor};width:32px;height:32px;border-radius:50%;border:3px solid white;display:flex;align-items:center;justify-content:center;font-size:16px;box-shadow:0 2px 8px rgba(0,0,0,0.3);">${typeInfo.emoji}</div>`,
              iconSize: [32, 32],
            });
            return (
              <Marker key={r.id} position={[r.latitude, r.longitude]} icon={icon}>
                <Popup>
                  <div className="min-w-[220px]">
                    <div className="mb-1 flex items-center gap-2">
                      <span>{typeInfo.emoji}</span>
                      <strong className="text-sm">{r.title}</strong>
                    </div>
                    <p className="mb-1 text-xs text-gray-500">{r.location}</p>
                    <p className="text-xs">
                      {(r.description || '').substring(0, 120)}
                      {r.description?.length > 120 ? '...' : ''}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className="rounded-full px-2 py-0.5 text-xs text-white" style={{ background: bgColor }}>
                        {sev.label}
                      </span>
                      <span className="text-xs text-gray-500">{r.date_reported}</span>
                    </div>
                    {r.media_urls?.length > 0 && (
                      <img src={r.media_urls[0]} alt="" className="mt-2 h-16 w-full rounded object-cover" />
                    )}
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>

      {/* Lista de incidencias */}
      <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
        {filtered.length === 0 ? (
          <p className="py-4 text-center text-sm text-muted-foreground">No hay incidencias con estos filtros</p>
        ) : (
          filtered.slice(0, 20).map((r) => {
            const evidenceLink = r.description?.match(/https:\/\/www\.instagram\.com\/p\/[\w-]+\//)?.[0];
            const typeInfo = getTypeInfo((r.contamination_types || [])[0]);
            const sev = getSeverity(r.severity_level);
            return (
              <div
                key={r.id}
                className="flex items-start gap-3 rounded-xl border border-border/40 bg-card p-3 transition-colors hover:bg-muted/30"
              >
                <span className="mt-0.5 text-xl">{typeInfo.emoji}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{r.title}</p>
                  <p className="flex items-center gap-1 truncate text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3 flex-shrink-0" />
                    {r.location || 'Sin ubicación'} · {r.date_reported || ''}
                  </p>
                  {evidenceLink && (
                    <details className="mt-2 text-sm">
                      <summary className="cursor-pointer font-semibold">Ver denuncia y evidencia</summary>
                      <p className="mt-2 whitespace-pre-line">{r.description.split(evidenceLink)[0].trim()}</p>
                      <a href={evidenceLink} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-semibold text-primary underline">Ver publicación original en Instagram</a>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {r.media_urls?.filter((url) => /\.(jpe?g|png|webp)(\?|$)/i.test(url) && url.startsWith('https://')).map((url, idx) => (
                          <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                            <img src={url} alt={`Fotografía ${idx + 1} aportada al reporte`} loading="lazy" className="aspect-square w-full rounded object-contain bg-muted" />
                          </a>
                        ))}
                      </div>
                    </details>
                  )}
                </div>
                <Badge className={`shrink-0 text-xs ${sev.chip}`}>{sev.label}</Badge>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}