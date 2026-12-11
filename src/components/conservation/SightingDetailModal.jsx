import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { MapPin, Calendar, Eye, Heart, Layers, Tag, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';

const STATUS_LABELS = {
  verified: { label: 'Verificado', color: 'bg-emerald-600 text-white' },
  pending: { label: 'Pendiente', color: 'bg-amber-500 text-white' },
  rejected: { label: 'Rechazado', color: 'bg-red-600 text-white' },
};

const HEALTH_LABELS = {
  healthy: '🟢 Saludable',
  injured: '🟠 Herido',
  sick: '🔴 Enfermo',
  deceased: '⚫ Fallecido',
  unknown: '⚪ Desconocido',
};

const HABITAT_LABELS = {
  canal: 'Canal',
  lake: 'Lago',
  wetland: 'Humedal',
  river: 'Río',
  captive: 'Cautiverio',
  laboratory: 'Laboratorio',
  other: 'Otro',
};

const COLOR_LABELS = {
  wild_type: 'Tipo silvestre',
  leucistic: 'Leucístico',
  albino: 'Albino',
  melanoid: 'Melanoid',
  golden: 'Dorado',
  copper: 'Cobre',
  chimera: 'Quimera',
  pardo: 'Pardo',
  other: 'Otro',
};

const RECORD_TYPE_LABELS = {
  ajolote: '🦎 Ajolote',
  adn: '🧬 ADN',
  avistamiento_silvestre: '🌿 Silvestre',
};

export default function SightingDetailModal({ sighting, open, onClose }) {
  const [photoIndex, setPhotoIndex] = useState(0);

  if (!sighting) return null;

  const photos = sighting.photo_urls?.length > 0
    ? sighting.photo_urls
    : sighting.photo_url
      ? [sighting.photo_url]
      : [];

  const statusInfo = STATUS_LABELS[sighting.status] || STATUS_LABELS.pending;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0">
        {/* Galería de fotos */}
        {photos.length > 0 && (
          <div className="relative bg-black rounded-t-xl overflow-hidden">
            <img
              src={photos[photoIndex]}
              alt={`Foto ${photoIndex + 1}`}
              className="w-full h-64 object-cover"
            />
            {photos.length > 1 && (
              <>
                <button
                  onClick={() => setPhotoIndex(i => (i - 1 + photos.length) % photos.length)}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1.5 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setPhotoIndex(i => (i + 1) % photos.length)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white rounded-full p-1.5 transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                  {photos.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPhotoIndex(i)}
                      className={`w-2 h-2 rounded-full transition-all ${i === photoIndex ? 'bg-white' : 'bg-white/40'}`}
                    />
                  ))}
                </div>
                <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                  {photoIndex + 1} / {photos.length}
                </div>
              </>
            )}
          </div>
        )}

        <div className="p-5 space-y-4">
          <DialogHeader>
            <div className="flex items-start justify-between gap-3">
              <DialogTitle className="text-xl font-bold leading-snug pr-2">
                🦎 {sighting.title || 'Avistamiento sin título'}
              </DialogTitle>
              <Badge className={`flex-shrink-0 ${statusInfo.color}`}>{statusInfo.label}</Badge>
            </div>
          </DialogHeader>

          {/* Info principal */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>{sighting.location_name || 'Xochimilco, CDMX'}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>{sighting.date_observed || 'Sin fecha'}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Eye className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>{sighting.specimen_count || 1} espécimen{sighting.specimen_count > 1 ? 'es' : ''}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Layers className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span>{HABITAT_LABELS[sighting.habitat_type] || 'Desconocido'}</span>
            </div>
          </div>

          {/* Descripción */}
          {sighting.description && (
            <div>
              <h4 className="text-sm font-semibold mb-1 text-foreground/80">Descripción</h4>
              <p className="text-sm text-foreground/70 leading-relaxed">{sighting.description}</p>
            </div>
          )}

          {/* Badges con datos biológicos */}
          <div className="flex flex-wrap gap-2">
            {sighting.species && (
              <Badge variant="outline" className="text-xs gap-1">
                <Tag className="w-3 h-3" />
                {sighting.species.replace(/_/g, ' ')}
              </Badge>
            )}
            {sighting.color_morph && (
              <Badge variant="outline" className="text-xs">
                🎨 {COLOR_LABELS[sighting.color_morph] || sighting.color_morph}
              </Badge>
            )}
            {sighting.health_status && (
              <Badge variant="outline" className="text-xs">
                {HEALTH_LABELS[sighting.health_status] || sighting.health_status}
              </Badge>
            )}
            {sighting.size_cm && (
              <Badge variant="outline" className="text-xs">
                📏 {sighting.size_cm} cm
              </Badge>
            )}
            {sighting.record_type && (
              <Badge variant="outline" className="text-xs">
                {RECORD_TYPE_LABELS[sighting.record_type] || sighting.record_type}
              </Badge>
            )}
          </div>

          {/* Notas de salud */}
          {sighting.health_notes && (
            <div className="rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800/50 p-3">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400 mb-1">
                <Heart className="w-3.5 h-3.5" />
                Notas de salud
              </div>
              <p className="text-sm text-amber-900 dark:text-amber-100">{sighting.health_notes}</p>
            </div>
          )}

          {/* Coordenadas + link mapa */}
          {sighting.latitude && sighting.longitude && (
            <div className="flex items-center justify-between rounded-lg bg-muted p-3">
              <div className="text-xs text-muted-foreground font-mono">
                📍 {sighting.latitude.toFixed(6)}, {sighting.longitude.toFixed(6)}
              </div>
              <a
                href={sighting.maps_link || `https://maps.google.com/?q=${sighting.latitude},${sighting.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-xs text-primary hover:underline font-medium"
              >
                Ver en Google Maps
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}

          {/* Verificado por */}
          {sighting.verified_by && (
            <p className="text-xs text-muted-foreground">
              ✅ Verificado por: {sighting.verified_by}
            </p>
          )}

          {/* Miniaturas de fotos */}
          {photos.length > 1 && (
            <div className="flex gap-2 flex-wrap">
              {photos.map((url, i) => (
                <button
                  key={i}
                  onClick={() => setPhotoIndex(i)}
                  className={`w-14 h-14 rounded-lg overflow-hidden border-2 transition-all ${
                    i === photoIndex ? 'border-emerald-500 ring-2 ring-emerald-300' : 'border-border'
                  }`}
                >
                  <img src={url} alt={`Miniatura ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}