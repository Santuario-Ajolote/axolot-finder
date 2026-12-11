import React, { useState, useRef, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion, AnimatePresence } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { MapPin, Plus, Trash2, X, Map, AlertTriangle } from 'lucide-react';
import L from 'leaflet';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';

const PLACEHOLDER_IMAGES = [
  'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1469022563149-aa64dbd37dae?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1511497584788-876760111969?w=400&h=300&fit=crop',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop',
];

const EMPTY_FORM = {
  name: '',
  description: '',
  type: 'good',
  latitude: null,
  longitude: null,
  media_urls: [],
  organization: 'Santuario Ajolote',
  status: 'pending',
  report_semarnat: false,
  report_semarnat_url: ''
};

function ActorModal({ actor, isOpen, onClose }) {
  if (!actor) return null;

  const getImage = (url, index) => {
    if (!url || !url.startsWith('http')) {
      return PLACEHOLDER_IMAGES[index % PLACEHOLDER_IMAGES.length];
    }
    return url;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <DialogTitle className="text-2xl font-heading">{actor.name}</DialogTitle>
              {actor.organization && (
                <p className="text-sm text-muted-foreground mt-1">{actor.organization}</p>
              )}
            </div>
            <Badge className={actor.type === 'good' ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}>
              {actor.type === 'good' ? '✅ Positivo' : '❌ Negativo'}
            </Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-6">
          {/* Descripción */}
          <div>
            <h3 className="font-semibold text-sm mb-2">Descripción</h3>
            <p className="text-sm text-foreground/80 leading-relaxed">{actor.description}</p>
          </div>

          {/* Ubicación */}
          {(actor.latitude && actor.longitude) && (
            <div>
              <h3 className="font-semibold text-sm mb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Ubicación
              </h3>
              <p className="text-xs font-mono text-muted-foreground">
                {actor.latitude.toFixed(5)}, {actor.longitude.toFixed(5)}
              </p>
            </div>
          )}

          {/* Galería de fotos */}
          {actor.media_urls && actor.media_urls.length > 0 && (
            <div>
              <h3 className="font-semibold text-sm mb-3">Galería</h3>
              <div className="grid grid-cols-2 gap-3">
                {actor.media_urls.map((url, i) => (
                  <div key={i} className="rounded-lg overflow-hidden border border-border">
                    <img
                      src={getImage(url, i)}
                      alt={`Foto ${i + 1}`}
                      className="w-full h-40 object-cover"
                      onError={(e) => {
                        e.target.src = PLACEHOLDER_IMAGES[i % PLACEHOLDER_IMAGES.length];
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Metadata */}
          <div className="grid grid-cols-2 gap-4 text-xs pt-4 border-t">
            <div>
              <span className="text-muted-foreground">Registrado:</span>
              <p className="font-semibold">{new Date(actor.created_date).toLocaleDateString('es-MX')}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Estado:</span>
              <Badge variant="outline" className="mt-1">{actor.status || 'pendiente'}</Badge>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function Actores() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedActor, setSelectedActor] = useState(null);
  const [mapOpen, setMapOpen] = useState(false);
  const [mapInstance, setMapInstance] = useState(null);
  const mapRef = useRef(null);
  const queryClient = useQueryClient();

  const { data: actores = [] } = useQuery({
    queryKey: ['actores'],
    queryFn: () => base44.entities.Actor.list('-created_date', 100),
    refetchInterval: 10000
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Actor.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['actores'] });
      setForm(EMPTY_FORM);
      setShowForm(false);
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Actor.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['actores'] });
    }
  });

  const handleFileUpload = async (files) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    const urls = [];
    for (const file of files) {
      const res = await base44.integrations.Core.UploadFile({ file });
      urls.push(res.file_url);
    }
    setForm(prev => ({ ...prev, media_urls: [...prev.media_urls, ...urls] }));
    setUploading(false);
  };

  useEffect(() => {
    if (mapOpen && mapRef.current && !mapInstance) {
      const map = L.map(mapRef.current).setView([19.285, -99.055], 13);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap',
        maxZoom: 19
      }).addTo(map);

      if (form.latitude && form.longitude) {
        L.circleMarker([form.latitude, form.longitude], {
          radius: 8,
          fillColor: form.type === 'good' ? '#10b981' : '#ef4444',
          color: form.type === 'good' ? '#059669' : '#991b1b',
          weight: 2,
          opacity: 1,
          fillOpacity: 0.8
        }).addTo(map);
      }

      map.on('click', (e) => {
        setForm(p => ({
          ...p,
          latitude: e.latlng.lat,
          longitude: e.latlng.lng
        }));
      });

      setMapInstance(map);
    }

    return () => {
      if (mapInstance && !mapOpen) {
        mapInstance.remove();
        setMapInstance(null);
      }
    };
  }, [mapOpen, mapInstance, form.latitude, form.longitude, form.type]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.description) return;
    createMutation.mutate(form);
  };

  const goodActors = actores.filter(a => a.type === 'good');
  const badActors = actores.filter(a => a.type === 'bad');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <PageMeta {...getPageSeo('actores', 'es')} />
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl font-bold">Actores Ambientales</h1>
            <p className="text-muted-foreground mt-1">Organizaciones e individuos en la conservación del ANP Xochimilco</p>
          </div>
          <Dialog open={showForm} onOpenChange={setShowForm}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary hover:to-primary/70 shadow-lg hover:shadow-xl transition-all scale-100 hover:scale-105 h-11 px-6 text-base font-bold">
                <Plus className="w-5 h-5" />
                ➕ Agregar Actor
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Registrar nuevo actor ambiental</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-sm font-semibold mb-2 block">Nombre del actor *</label>
                  <Input
                    placeholder="Ej: Asociación CIMA, UNAM Instituto de Ecología"
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold mb-2 block">Tipo de actor *</label>
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setForm(p => ({ ...p, type: 'good' }))}
                      className={`flex-1 px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                        form.type === 'good'
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                          : 'border-border hover:bg-muted'
                      }`}
                    >
                      ✅ Positivo
                    </button>
                    <button
                      type="button"
                      onClick={() => setForm(p => ({ ...p, type: 'bad' }))}
                      className={`flex-1 px-4 py-2 rounded-lg border-2 font-medium transition-all ${
                        form.type === 'bad'
                          ? 'border-red-500 bg-red-50 text-red-900'
                          : 'border-border hover:bg-muted'
                      }`}
                    >
                      ❌ Negativo
                    </button>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-semibold mb-2 block">Descripción *</label>
                  <Textarea
                    placeholder="Describe el rol, actividades e impacto..."
                    value={form.description}
                    onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                    rows={4}
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold mb-2 block">Ubicación en mapa</label>
                  <button
                    type="button"
                    onClick={() => setMapOpen(!mapOpen)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border-2 border-primary/30 bg-primary/5 hover:bg-primary/10 transition-colors text-primary font-medium"
                  >
                    <Map className="w-4 h-4" />
                    {form.latitude && form.longitude ? `📍 ${form.latitude.toFixed(4)}, ${form.longitude.toFixed(4)}` : 'Seleccionar ubicación en mapa'}
                  </button>
                  {mapOpen && (
                    <div className="mt-3 rounded-lg overflow-hidden border border-border">
                      <div ref={mapRef} className="h-64 w-full" />
                      <div className="bg-muted p-2 text-xs text-muted-foreground text-center">
                        Haz clic en el mapa para seleccionar la ubicación
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-sm font-semibold mb-2 block">Fotos (opcional)</label>
                  <label className={`flex items-center justify-center gap-2 w-full rounded-lg border-2 border-dashed px-4 py-3 cursor-pointer transition-colors ${uploading ? 'border-primary/40' : 'border-border/50 hover:border-primary/40'}`}>
                    <span className="text-muted-foreground text-sm">{uploading ? 'Subiendo...' : 'Adjuntar fotos'}</span>
                    <input type="file" multiple accept="image/*" className="hidden" onChange={e => handleFileUpload(Array.from(e.target.files))} disabled={uploading} />
                  </label>
                </div>

                {form.type === 'bad' && (
                  <div className="border border-red-200 dark:border-red-800 rounded-lg p-4 bg-red-50 dark:bg-red-950/20 space-y-3">
                    <div className="flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-red-600 dark:text-red-400" />
                      <label className="text-sm font-semibold text-red-900 dark:text-red-100">Denunciar a SEMARNAT</label>
                    </div>
                    <p className="text-xs text-red-800 dark:text-red-300">¿Deseas reportar este actor negativo a las autoridades ambientales?</p>
                    <button
                      type="button"
                      onClick={() => setForm(p => ({ ...p, report_semarnat: !p.report_semarnat }))}
                      className={`w-full px-4 py-2 rounded-lg font-medium transition-all ${
                        form.report_semarnat
                          ? 'bg-red-600 text-white'
                          : 'bg-white dark:bg-red-900/30 border border-red-300 dark:border-red-700 text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/50'
                      }`}
                    >
                      {form.report_semarnat ? '✓ Sí, denunciar a SEMARNAT' : 'Denunciar a SEMARNAT'}
                    </button>
                    {form.report_semarnat && (
                      <Input
                        placeholder="URL o referencia de denuncia (opcional)"
                        value={form.report_semarnat_url}
                        onChange={e => setForm(p => ({ ...p, report_semarnat_url: e.target.value }))}
                        className="text-sm"
                      />
                    )}
                  </div>
                )}

                <div className="flex gap-3">
                  <Button type="submit" disabled={createMutation.isPending || uploading} className="flex-1">
                    {createMutation.isPending ? 'Guardando...' : 'Registrar'}
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                    Cancelar
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div className="bg-emerald-50 dark:bg-emerald-950/30 rounded-xl p-4 border border-emerald-200 dark:border-emerald-800">
            <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">✅ Positivos</div>
            <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">{goodActors.length}</div>
          </div>
          <div className="bg-red-50 dark:bg-red-950/30 rounded-xl p-4 border border-red-200 dark:border-red-800">
            <div className="text-xs text-red-600 dark:text-red-400 font-semibold">❌ Negativos</div>
            <div className="text-2xl font-bold text-red-700 dark:text-red-300">{badActors.length}</div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-950/30 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
            <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold">Total</div>
            <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">{actores.length}</div>
          </div>
        </div>
      </motion.div>

      {/* Dos columnas: Buenos y Malos */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Actores Positivos */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <h2 className="font-heading font-bold text-xl flex items-center gap-2">
            <span className="text-3xl">✅</span> Conservación ({goodActors.length})
          </h2>
          <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2">
            {goodActors.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">Sin actores positivos</p>
            ) : (
              <AnimatePresence>
                {goodActors.map(actor => (
                  <motion.div
                    key={actor.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedActor(actor)}
                    className="group cursor-pointer rounded-xl border border-emerald-200/60 dark:border-emerald-800/40 bg-gradient-to-br from-emerald-50 to-emerald-50/30 dark:from-emerald-950/20 dark:to-emerald-950/10 p-4 space-y-3 hover:border-emerald-400/60 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-sm leading-snug text-emerald-900 dark:text-emerald-100 line-clamp-2 flex-1">
                        {actor.name}
                      </h3>
                      <Badge className="bg-emerald-600 text-white text-xs flex-shrink-0">✅</Badge>
                    </div>

                    <p className="text-xs text-foreground/70 leading-relaxed line-clamp-2">
                      {actor.description}
                    </p>

                    {actor.media_urls?.length > 0 && (
                      <div className="grid grid-cols-3 gap-2">
                        {actor.media_urls.slice(0, 3).map((url, i) => (
                          <img
                            key={i}
                            src={url}
                            alt=""
                            className="w-full h-16 object-cover rounded border border-emerald-200/50 dark:border-emerald-800/30"
                            onError={(e) => {
                              e.target.src = PLACEHOLDER_IMAGES[i % PLACEHOLDER_IMAGES.length];
                            }}
                          />
                        ))}
                      </div>
                    )}

                    <Button size="sm" variant="outline" className="w-full text-xs h-7">
                      Ver detalles
                    </Button>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </motion.div>

        {/* Actores Negativos */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <h2 className="font-heading font-bold text-xl flex items-center gap-2">
            <span className="text-3xl">❌</span> Amenazas ({badActors.length})
          </h2>
          <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2">
            {badActors.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">Sin actores negativos</p>
            ) : (
              <AnimatePresence>
                {badActors.map(actor => (
                  <motion.div
                    key={actor.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedActor(actor)}
                    className="group cursor-pointer rounded-xl border border-red-200/60 dark:border-red-800/40 bg-gradient-to-br from-red-50 to-red-50/30 dark:from-red-950/20 dark:to-red-950/10 p-4 space-y-3 hover:border-red-400/60 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-bold text-sm leading-snug text-red-900 dark:text-red-100 line-clamp-2 flex-1">
                        {actor.name}
                      </h3>
                      <Badge className="bg-red-600 text-white text-xs flex-shrink-0">❌</Badge>
                    </div>

                    <p className="text-xs text-foreground/70 leading-relaxed line-clamp-2">
                      {actor.description}
                    </p>

                    {actor.media_urls?.length > 0 && (
                      <div className="grid grid-cols-3 gap-2">
                        {actor.media_urls.slice(0, 3).map((url, i) => (
                          <img
                            key={i}
                            src={url}
                            alt=""
                            className="w-full h-16 object-cover rounded border border-red-200/50 dark:border-red-800/30"
                            onError={(e) => {
                              e.target.src = PLACEHOLDER_IMAGES[i % PLACEHOLDER_IMAGES.length];
                            }}
                          />
                        ))}
                      </div>
                    )}

                    <Button size="sm" variant="outline" className="w-full text-xs h-7">
                      Ver detalles
                    </Button>
                  </motion.div>
                ))}
              </AnimatePresence>
            )}
          </div>
        </motion.div>
      </div>

      {/* Modal detallado */}
      <ActorModal actor={selectedActor} isOpen={!!selectedActor} onClose={() => setSelectedActor(null)} />
    </div>
  );
}