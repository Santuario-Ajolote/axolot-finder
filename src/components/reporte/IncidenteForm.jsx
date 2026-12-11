import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import '@/lib/leafletSetup';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import {
  AlertTriangle, ExternalLink, Camera, CheckCircle2, MapPin, Calendar, User, Eye, EyeOff, Upload, PenLine,
} from 'lucide-react';
import { INCIDENT_TYPES } from '@/lib/incidentes';

const EMPTY_FORM = {
  title: '',
  description: '',
  incident_type: '',
  location: '',
  latitude: null,
  longitude: null,
  media_urls: [],
  date_reported: new Date().toISOString().slice(0, 16),
  reporter_name: '',
  is_anonymous: false,
  contact_info: '',
  severity_level: 'moderate',
  source: 'ciudadano',
};

function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export default function IncidenteForm() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [mapPin, setMapPin] = useState(null);

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.EnvironmentalReport.create(data),
    onSuccess: () => {
      base44.analytics.track({ eventName: 'environmental_report_submitted' });
      queryClient.invalidateQueries({ queryKey: ['incidencias'] });
      queryClient.invalidateQueries({ queryKey: ['environmental-reports'] });
      setSubmitted(true);
      setForm(EMPTY_FORM);
      setMapPin(null);
    },
  });

  const handleFileUpload = async (files) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    const urls = [];
    for (const file of files) {
      const res = await base44.integrations.Core.UploadFile({ file });
      urls.push(res.file_url);
    }
    setForm((prev) => ({ ...prev, media_urls: [...prev.media_urls, ...urls] }));
    setUploading(false);
  };

  const handleMapClick = (lat, lng) => {
    setMapPin({ lat, lng });
    setForm((prev) => ({ ...prev, latitude: lat, longitude: lng }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.description || !form.incident_type) return;
    createMutation.mutate({
      ...form,
      title: form.is_anonymous ? `[Anónimo] ${form.title}` : form.title,
      contamination_types: [form.incident_type],
      date_reported: form.date_reported ? form.date_reported.slice(0, 10) : new Date().toISOString().slice(0, 10),
    });
  };

  return (
    <Card className="overflow-hidden border-destructive/25">
      <div className="bg-destructive px-4 py-3 sm:px-5">
        <p className="text-[9px] font-black uppercase tracking-[0.24em] text-white/75">Formulario ciudadano</p>
        <p className="font-heading text-lg font-bold text-white">Nueva incidencia ambiental</p>
      </div>
      <CardContent className="pt-5">
        {submitted ? (
          <div className="space-y-3 py-8 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
            <h3 className="font-heading text-xl font-bold">¡Incidencia registrada!</h3>
            <p className="text-sm text-muted-foreground">
              Tu reporte ha sido guardado y aparecerá en el mapa. Compártelo para que más gente lo vea.
            </p>
            <Button onClick={() => setSubmitted(false)} variant="outline" className="mt-4">
              Registrar otra incidencia
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="flex items-center gap-2 font-heading text-lg font-bold">
              <PenLine className="h-4 w-4 text-destructive" /> Cuéntanos qué está pasando
            </h2>

            {/* Tipo de incidencia */}
            <div>
              <label className="mb-2 block text-sm font-semibold">Tipo de reporte o incidencia *</label>
              <div className="grid max-h-48 grid-cols-2 gap-2 overflow-y-auto pr-1">
                {INCIDENT_TYPES.map((t) => (
                  <button
                    key={t.value}
                    type="button"
                    onClick={() => setForm((p) => ({ ...p, incident_type: t.value }))}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-medium transition-all ${
                      form.incident_type === t.value
                        ? 'border-destructive bg-destructive/10 text-destructive'
                        : 'border-border/50 hover:bg-muted/50'
                    }`}
                  >
                    <span>{t.emoji}</span>
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Título */}
            <div>
              <label className="mb-1 block text-sm font-semibold">Título del reporte *</label>
              <Input
                required
                placeholder="Ej: Descarga de aguas negras en canal"
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              />
            </div>

            {/* Descripción */}
            <div>
              <label className="mb-1 block text-sm font-semibold">Descripción detallada *</label>
              <Textarea
                required
                placeholder="Describe qué ocurre, cuándo, quiénes están involucrados..."
                rows={3}
                value={form.description}
                onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              />
            </div>

            {/* Fecha y hora */}
            <div>
              <label className="mb-1 flex items-center gap-1 text-sm font-semibold">
                <Calendar className="h-3.5 w-3.5" /> Fecha y hora
              </label>
              <Input
                type="datetime-local"
                value={form.date_reported}
                onChange={(e) => setForm((p) => ({ ...p, date_reported: e.target.value }))}
              />
            </div>

            {/* Ubicación en mapa */}
            <div>
              <label className="mb-1 flex items-center gap-1 text-sm font-semibold">
                <MapPin className="h-3.5 w-3.5" /> Ubicación — haz clic en el mapa
              </label>
              <Input
                placeholder="Nombre del lugar (ej: San Gregorio Atlapulco)"
                value={form.location}
                onChange={(e) => setForm((p) => ({ ...p, location: e.target.value }))}
                className="mb-2"
              />
              <div className="overflow-hidden rounded-xl border border-border/50" style={{ height: 200 }}>
                <MapContainer center={[19.285, -99.055]} zoom={13} style={{ height: '100%', width: '100%' }}>
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <MapClickHandler onMapClick={handleMapClick} />
                  {mapPin && (
                    <Marker position={[mapPin.lat, mapPin.lng]}>
                      <Popup>📍 Ubicación seleccionada</Popup>
                    </Marker>
                  )}
                </MapContainer>
              </div>
              {mapPin && (
                <p className="mt-1 text-xs text-emerald-700">
                  ✓ Coordenadas: {mapPin.lat.toFixed(5)}, {mapPin.lng.toFixed(5)}
                </p>
              )}
            </div>

            {/* Fotos */}
            <div>
              <label className="mb-1 flex items-center gap-1 text-sm font-semibold">
                <Camera className="h-3.5 w-3.5" /> Fotografías (opcional)
              </label>
              <label
                className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed px-4 py-3 text-sm transition-colors ${
                  uploading ? 'border-primary/40 bg-primary/5' : 'border-border/50 hover:border-primary/40'
                }`}
              >
                <Upload className="h-4 w-4 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {uploading ? 'Subiendo...' : 'Adjuntar fotos o videos'}
                </span>
                <input
                  type="file"
                  multiple
                  accept="image/*,video/*"
                  className="hidden"
                  onChange={(e) => handleFileUpload(Array.from(e.target.files))}
                  disabled={uploading}
                />
              </label>
              {form.media_urls.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {form.media_urls.map((url, i) => (
                    <div key={i} className="relative">
                      <img src={url} alt="" className="h-14 w-14 rounded-lg border object-cover" />
                      <button
                        type="button"
                        onClick={() =>
                          setForm((p) => ({ ...p, media_urls: p.media_urls.filter((_, idx) => idx !== i) }))
                        }
                        className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-xs text-white"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Severidad */}
            <div>
              <label className="mb-1 block text-sm font-semibold">Severidad</label>
              <select
                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                value={form.severity_level}
                onChange={(e) => setForm((p) => ({ ...p, severity_level: e.target.value }))}
              >
                <option value="low">🟢 Baja</option>
                <option value="moderate">🟡 Moderada</option>
                <option value="high">🟠 Alta</option>
                <option value="critical">🔴 Crítica</option>
              </select>
            </div>

            {/* Anónimo */}
            <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3">
              <button
                type="button"
                onClick={() => setForm((p) => ({ ...p, is_anonymous: !p.is_anonymous }))}
                className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                  form.is_anonymous ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                {form.is_anonymous ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                {form.is_anonymous ? 'Reporte anónimo activado' : 'Activar reporte anónimo'}
              </button>
            </div>

            {/* Datos opcionales */}
            {!form.is_anonymous && (
              <div className="space-y-3">
                <div>
                  <label className="mb-1 flex items-center gap-1 text-sm font-semibold">
                    <User className="h-3.5 w-3.5" /> Nombre (opcional)
                  </label>
                  <Input
                    placeholder="Tu nombre"
                    value={form.reporter_name}
                    onChange={(e) => setForm((p) => ({ ...p, reporter_name: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold">Contacto opcional</label>
                  <Input
                    placeholder="Email o teléfono"
                    value={form.contact_info}
                    onChange={(e) => setForm((p) => ({ ...p, contact_info: e.target.value }))}
                  />
                </div>
              </div>
            )}

            <Button
              type="submit"
              className="w-full gap-2 bg-destructive font-semibold text-white hover:bg-destructive/90"
              disabled={createMutation.isPending || uploading}
            >
              <AlertTriangle className="h-4 w-4" />
              {createMutation.isPending ? 'Enviando...' : 'Registrar incidencia'}
            </Button>

            {/* SEMARNAT CTA */}
            <a
              href="https://www.profepa.gob.mx/innovaportal/v/9199/1/mx/12_que_puedes_denunciar.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-green-700 py-2.5 text-sm font-semibold text-green-800 transition-colors hover:bg-green-50"
            >
              <ExternalLink className="h-4 w-4" /> 🌿 También denuncia en PROFEPA (portal oficial)
            </a>
          </form>
        )}
      </CardContent>
    </Card>
  );
}