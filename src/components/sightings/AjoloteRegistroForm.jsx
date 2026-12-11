import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Loader2, Upload, X, ImageIcon, Plus, User } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { useToast } from "@/components/ui/use-toast";

const SPECIES_OPTIONS = [
  { value: 'ambystoma_mexicanum', label: 'Ambystoma mexicanum (Ajolote de Xochimilco)' },
  { value: 'ambystoma_velasci', label: 'Ambystoma velasci (Ajolote del Altiplano)' },
  { value: 'ambystoma_altamirani', label: 'Ambystoma altamirani (Ajolote de Altamirano)' },
  { value: 'ambystoma_andersoni', label: 'Ambystoma andersoni (Ajolote de Jalisco)' },
  { value: 'ambystoma_taylori', label: 'Ambystoma taylori (Ajolote de Zacapu)' },
  { value: 'ambystoma_dumerilii', label: 'Ambystoma dumerilii (Ajolote de Pátzcuaro)' },
  { value: 'ambystoma_granulosum', label: 'Ambystoma granulosum' },
  { value: 'ambystoma_lermaense', label: 'Ambystoma lermaense (Ajolote del Lerma)' },
  { value: 'ambystoma_ordinarium', label: 'Ambystoma ordinarium (Ajolote de Michoacán)' },
  { value: 'ambystoma_silvense', label: 'Ambystoma silvense' },
  { value: 'ambystoma_amblycephalum', label: 'Ambystoma amblycephalum' },
  { value: 'ambystoma_bombypellum', label: 'Ambystoma bombypellum' },
  { value: 'ambystoma_leorae', label: 'Ambystoma leorae' },
  { value: 'ambystoma_rivulare', label: 'Ambystoma rivulare' },
  { value: 'ambystoma_tigrinum', label: 'Ambystoma tigrinum (Salamandra tigre)' },
  { value: 'other', label: 'Otra / Desconocida' },
];

const MORPH_OPTIONS = [
  { value: 'wild_type', label: 'Tipo silvestre' },
  { value: 'leucistic', label: 'Leucístico' },
  { value: 'albino', label: 'Albino' },
  { value: 'melanoid', label: 'Melanoide' },
  { value: 'golden', label: 'Dorado' },
  { value: 'copper', label: 'Cobre' },
  { value: 'chimera', label: 'Quimera' },
  { value: 'pardo', label: 'Pardo' },
  { value: 'other', label: 'Otro' },
];

const EMPTY_FORM = {
  title: '', description: '', record_type: 'ajolote',
  species: '', color_morph: '', habitat_type: '',
  health_status: '', health_notes: '',
  location_name: '', maps_link: '',
  latitude: '', longitude: '',
  date_observed: '', specimen_count: 1, size_cm: '',
};

export default function AjoloteRegistroForm({ open, onOpenChange }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [photos, setPhotos] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState(null);
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Cargar usuario autenticado
  useEffect(() => {
    base44.auth.me().then(u => setUser(u)).catch(() => setUser(null));
  }, [open]);

  const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

  const handlePhotoUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploading(true);
    const uploads = await Promise.all(files.map(file => base44.integrations.Core.UploadFile({ file })));
    setPhotos(prev => [...prev, ...uploads.map(u => u.file_url)]);
    setUploading(false);
    e.target.value = '';
  };

  const removePhoto = (idx) => setPhotos(prev => prev.filter((_, i) => i !== idx));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    await base44.entities.Sighting.create({
      ...form,
      latitude: form.latitude ? parseFloat(form.latitude) : undefined,
      longitude: form.longitude ? parseFloat(form.longitude) : undefined,
      specimen_count: parseInt(form.specimen_count) || 1,
      size_cm: form.size_cm ? parseFloat(form.size_cm) : undefined,
      photo_urls: photos,
      photo_url: photos[0] || '',
      status: 'pending',
    });
    queryClient.invalidateQueries({ queryKey: ['sightings'] });
    toast({ title: 'Registro enviado', description: 'Tu registro será revisado por nuestro equipo.' });
    onOpenChange(false);
    setForm(EMPTY_FORM);
    setPhotos([]);
    setSaving(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <DialogTitle className="font-heading text-xl">Nuevo Registro de Ajolote / ADN</DialogTitle>
            {user && (
              <Badge className="bg-primary/10 text-primary flex items-center gap-1">
                <User className="w-3 h-3" />
                {user.full_name}
              </Badge>
            )}
          </div>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Tipo de registro */}
          <div>
            <Label>Tipo de registro *</Label>
            <Select value={form.record_type} onValueChange={v => update('record_type', v)}>
              <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="ajolote">Registro de Ajolote</SelectItem>
                <SelectItem value="adn">Registro de ADN</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Título y descripción */}
          <div>
            <Label>Título *</Label>
            <Input placeholder="Ej: Ambystoma mexicanum — UNAM Lab 4" value={form.title} onChange={e => update('title', e.target.value)} required className="rounded-xl" />
          </div>
          <div>
            <Label>Descripción</Label>
            <Textarea placeholder="Describe el registro, contexto, condiciones..." value={form.description} onChange={e => update('description', e.target.value)} className="rounded-xl" />
          </div>

          {/* Especie */}
          <div>
            <Label>Especie</Label>
            <Select value={form.species} onValueChange={v => update('species', v)}>
              <SelectTrigger className="rounded-xl"><SelectValue placeholder="Seleccionar especie" /></SelectTrigger>
              <SelectContent className="max-h-64">
                {SPECIES_OPTIONS.map(s => <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>

          {/* Morfo y hábitat */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Morfo de color</Label>
              <Select value={form.color_morph} onValueChange={v => update('color_morph', v)}>
                <SelectTrigger className="rounded-xl"><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                <SelectContent>
                  {MORPH_OPTIONS.map(m => <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Hábitat</Label>
              <Select value={form.habitat_type} onValueChange={v => update('habitat_type', v)}>
                <SelectTrigger className="rounded-xl"><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="canal">Canal</SelectItem>
                  <SelectItem value="lake">Lago</SelectItem>
                  <SelectItem value="wetland">Humedal</SelectItem>
                  <SelectItem value="river">Río</SelectItem>
                  <SelectItem value="captive">Cautiverio</SelectItem>
                  <SelectItem value="laboratory">Laboratorio</SelectItem>
                  <SelectItem value="other">Otro</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Salud */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Estado de salud</Label>
              <Select value={form.health_status} onValueChange={v => update('health_status', v)}>
                <SelectTrigger className="rounded-xl"><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="healthy">Saludable</SelectItem>
                  <SelectItem value="injured">Lesionado</SelectItem>
                  <SelectItem value="sick">Enfermo</SelectItem>
                  <SelectItem value="deceased">Fallecido</SelectItem>
                  <SelectItem value="unknown">Desconocido</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Índice de salud (texto libre)</Label>
              <Input placeholder="Ej: Branquias activas, sin lesiones..." value={form.health_notes} onChange={e => update('health_notes', e.target.value)} className="rounded-xl" />
            </div>
          </div>

          {/* Fecha y tamaño */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Fecha *</Label>
              <Input type="date" value={form.date_observed} onChange={e => update('date_observed', e.target.value)} required className="rounded-xl" />
            </div>
            <div>
              <Label>Tamaño estimado (cm)</Label>
              <Input type="number" step="0.1" placeholder="Ej: 18" value={form.size_cm} onChange={e => update('size_cm', e.target.value)} className="rounded-xl" />
            </div>
          </div>

          {/* Ubicación */}
          <div className="rounded-xl border border-border/50 p-4 space-y-3 bg-secondary/30">
            <p className="text-sm font-medium">Ubicación</p>
            <div>
              <Label>Nombre del lugar</Label>
              <Input placeholder="Ej: Lab Biología UNAM, Canal Cuemanco" value={form.location_name} onChange={e => update('location_name', e.target.value)} className="rounded-xl" />
            </div>
            <div>
              <Label>Link de Google Maps (opcional)</Label>
              <Input placeholder="https://maps.google.com/..." value={form.maps_link} onChange={e => update('maps_link', e.target.value)} className="rounded-xl" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label>Latitud (opcional)</Label>
                <Input type="number" step="any" placeholder="19.2705" value={form.latitude} onChange={e => update('latitude', e.target.value)} className="rounded-xl" />
              </div>
              <div>
                <Label>Longitud (opcional)</Label>
                <Input type="number" step="any" placeholder="-99.1024" value={form.longitude} onChange={e => update('longitude', e.target.value)} className="rounded-xl" />
              </div>
            </div>
          </div>

          {/* Fotos múltiples */}
          <div>
            <Label>Fotografías (puedes subir varias)</Label>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {photos.map((url, idx) => (
                <div key={idx} className="relative aspect-square rounded-xl overflow-hidden border border-border/50">
                  <img src={url} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removePhoto(idx)}
                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-destructive flex items-center justify-center text-white"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              <label className={`aspect-square rounded-xl border-2 border-dashed border-border hover:border-primary/50 cursor-pointer transition-colors flex flex-col items-center justify-center gap-1 ${uploading ? 'opacity-50 pointer-events-none' : ''}`}>
                {uploading ? <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" /> : (
                  <>
                    <Plus className="w-5 h-5 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">Agregar</span>
                  </>
                )}
                <input type="file" accept="image/*" multiple className="hidden" onChange={handlePhotoUpload} disabled={uploading} />
              </label>
            </div>
          </div>

          <Button type="submit" className="w-full rounded-xl h-11" disabled={saving || uploading}>
            {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
            Enviar Registro
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}