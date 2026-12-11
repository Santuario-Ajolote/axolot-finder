import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Loader2, CheckCircle2, XCircle, MapPin, Calendar, Fish, FileText, Archive, Pencil, X, Upload, Camera, Users } from 'lucide-react';
import UsersPanel from '@/components/admin/UsersPanel';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { useAuth } from '@/lib/AuthContext';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';

const TYPE_ICONS  = { foto: '📷', video: '🎥', documento: '📄', tesis: '📚', otro: '📎' };
const TYPE_LABELS = { foto: 'Fotografía', video: 'Video', documento: 'Documento', tesis: 'Tesis', otro: 'Otro' };

const AXOLOTL_SPECIES = [
  { value: 'ambystoma_mexicanum',      label: 'A. mexicanum — Xochimilco',       region: 'mx' },
  { value: 'ambystoma_velasci',        label: 'A. velasci — Altiplano Central',  region: 'mx' },
  { value: 'ambystoma_altamirani',     label: 'A. altamirani — Montaña',         region: 'mx' },
  { value: 'ambystoma_andersoni',      label: 'A. andersoni — Zacapu',           region: 'mx' },
  { value: 'ambystoma_taylori',        label: 'A. taylori — Alchichica',         region: 'mx' },
  { value: 'ambystoma_dumerilii',      label: 'A. dumerilii — Pátzcuaro',        region: 'mx' },
  { value: 'ambystoma_granulosum',     label: 'A. granulosum',                   region: 'mx' },
  { value: 'ambystoma_lermaense',      label: 'A. lermaense — Lerma',            region: 'mx' },
  { value: 'ambystoma_ordinarium',     label: 'A. ordinarium — Michoacán',       region: 'mx' },
  { value: 'ambystoma_silvense',       label: 'A. silvense — Bosques',           region: 'mx' },
  { value: 'ambystoma_amblycephalum',  label: 'A. amblycephalum — Zacatlán',     region: 'mx' },
  { value: 'ambystoma_bombypellum',    label: 'A. bombypellum',                  region: 'mx' },
  { value: 'ambystoma_leorae',         label: 'A. leorae — Montaña norte',       region: 'mx' },
  { value: 'ambystoma_rivulare',       label: 'A. rivulare — Río',               region: 'mx' },
  { value: 'ambystoma_tigrinum',       label: 'A. tigrinum — Salamandra tigre',  region: 'na' },
  { value: 'ambystoma_maculatum',      label: 'A. maculatum — Manchada',         region: 'na' },
  { value: 'ambystoma_laterale',       label: 'A. laterale — Azul',              region: 'na' },
  { value: 'other',                    label: 'Otra / No identificada',           region: 'other' },
];

const HABITAT_TYPES = [
  { value: 'canal',      label: 'Canal chinampero' },
  { value: 'lake',       label: 'Lago / Laguna' },
  { value: 'wetland',    label: 'Humedal / Ciénega' },
  { value: 'river',      label: 'Río / Arroyo' },
  { value: 'captive',    label: 'Cautiverio' },
  { value: 'laboratory', label: 'Laboratorio' },
  { value: 'other',      label: 'Otro' },
];

const HEALTH_STATUSES = [
  { value: 'healthy',  label: 'Saludable' },
  { value: 'injured',  label: 'Lesionado' },
  { value: 'sick',     label: 'Enfermo' },
  { value: 'deceased', label: 'Fallecido' },
  { value: 'unknown',  label: 'Desconocido' },
];

const COLOR_MORPHS = [
  { value: 'wild_type', label: 'Tipo silvestre' },
  { value: 'leucistic',  label: 'Leucístico' },
  { value: 'albino',     label: 'Albino' },
  { value: 'melanoid',   label: 'Melanoide' },
  { value: 'golden',     label: 'Dorado (GFP)' },
  { value: 'copper',     label: 'Cobre' },
  { value: 'chimera',    label: 'Quimera' },
  { value: 'pardo',      label: 'Pardo / Café' },
  { value: 'other',      label: 'Otro' },
];

// ── Edit Dialog ───────────────────────────────────────────────────────────────
function EditSightingDialog({ sighting, onClose, onSave }) {
  const [form, setForm] = useState({ ...sighting });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const up = (f, v) => setForm(p => ({ ...p, [f]: v }));

  const handlePhotos = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploading(true);
    const results = await Promise.all(files.map(f => base44.integrations.Core.UploadFile({ file: f })));
    const newUrls = results.map(r => r.file_url);
    const existing = form.photo_urls || [];
    setForm(p => ({ ...p, photo_urls: [...existing, ...newUrls], photo_url: p.photo_url || newUrls[0] }));
    setUploading(false);
    e.target.value = '';
  };

  const removePhoto = (url) => {
    setForm(p => ({
      ...p,
      photo_urls: (p.photo_urls || []).filter(u => u !== url),
      photo_url: p.photo_url === url ? (p.photo_urls?.filter(u => u !== url)[0] || '') : p.photo_url,
    }));
  };

  const handleSave = async () => {
    setSaving(true);
    await onSave(form);
    setSaving(false);
    onClose();
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-lg flex items-center gap-2">
            <Pencil className="w-4 h-4 text-primary" /> Editar Avistamiento
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* Título */}
          <div>
            <label className="text-sm font-semibold mb-1 block">Título *</label>
            <Input value={form.title || ''} onChange={e => up('title', e.target.value)} className="rounded-xl" />
          </div>

          {/* Descripción */}
          <div>
            <label className="text-sm font-semibold mb-1 block">Descripción</label>
            <Textarea rows={3} value={form.description || ''} onChange={e => up('description', e.target.value)} className="rounded-xl" />
          </div>

          {/* Especie */}
          <div>
            <label className="text-sm font-semibold mb-1 block">Especie</label>
            <select className="w-full px-3 py-2 border border-input rounded-xl text-sm bg-background"
              value={form.species || ''} onChange={e => up('species', e.target.value)}>
              <optgroup label="🇲🇽 México">
                {AXOLOTL_SPECIES.filter(s => s.region === 'mx').map(s => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </optgroup>
              <optgroup label="🌎 Norteamérica">
                {AXOLOTL_SPECIES.filter(s => s.region === 'na').map(s => (
                  <option key={s.value} value={s.value}>{s.label}</option>
                ))}
              </optgroup>
              <option value="other">Otra / No identificada</option>
            </select>
          </div>

          {/* Fecha + Especímenes */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold mb-1 block">Fecha observada</label>
              <Input type="date" value={form.date_observed || ''} onChange={e => up('date_observed', e.target.value)} className="rounded-xl" />
            </div>
            <div>
              <label className="text-sm font-semibold mb-1 block">Especímenes</label>
              <Input type="number" min={1} value={form.specimen_count || 1} onChange={e => up('specimen_count', e.target.value)} className="rounded-xl" />
            </div>
          </div>

          {/* Hábitat + Salud */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold mb-1 block">Hábitat</label>
              <Select value={form.habitat_type || ''} onValueChange={v => up('habitat_type', v)}>
                <SelectTrigger className="rounded-xl"><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                <SelectContent>
                  {HABITAT_TYPES.map(h => <SelectItem key={h.value} value={h.value}>{h.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-semibold mb-1 block">Estado de salud</label>
              <Select value={form.health_status || ''} onValueChange={v => up('health_status', v)}>
                <SelectTrigger className="rounded-xl"><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                <SelectContent>
                  {HEALTH_STATUSES.map(h => <SelectItem key={h.value} value={h.value}>{h.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Morfo + Tamaño */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-semibold mb-1 block">Morfo de color</label>
              <Select value={form.color_morph || ''} onValueChange={v => up('color_morph', v)}>
                <SelectTrigger className="rounded-xl"><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                <SelectContent>
                  {COLOR_MORPHS.map(c => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-semibold mb-1 block">Tamaño (cm)</label>
              <Input type="number" step="0.1" value={form.size_cm || ''} onChange={e => up('size_cm', e.target.value)} className="rounded-xl" />
            </div>
          </div>

          {/* Notas */}
          <div>
            <label className="text-sm font-semibold mb-1 block">Notas de observación</label>
            <Input value={form.health_notes || ''} onChange={e => up('health_notes', e.target.value)} className="rounded-xl"
              placeholder="Ej: branquias visibles, comportamiento activo..." />
          </div>

          {/* Ubicación */}
          <div className="rounded-xl border border-border/50 bg-muted/20 p-3 space-y-2">
            <label className="text-sm font-semibold flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" /> Ubicación</label>
            <Input placeholder="Nombre del lugar" value={form.location_name || ''} onChange={e => up('location_name', e.target.value)} className="rounded-xl" />
            <div className="grid grid-cols-2 gap-2">
              <Input type="number" step="any" placeholder="Latitud" value={form.latitude || ''} onChange={e => up('latitude', e.target.value)} className="rounded-xl font-mono text-sm" />
              <Input type="number" step="any" placeholder="Longitud" value={form.longitude || ''} onChange={e => up('longitude', e.target.value)} className="rounded-xl font-mono text-sm" />
            </div>
            <Input placeholder="Link Google Maps (opcional)" value={form.maps_link || ''} onChange={e => up('maps_link', e.target.value)} className="rounded-xl text-xs" />
          </div>

          {/* Estado */}
          <div>
            <label className="text-sm font-semibold mb-1 block">Estado de verificación</label>
            <Select value={form.status || 'pending'} onValueChange={v => up('status', v)}>
              <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">⏳ Pendiente</SelectItem>
                <SelectItem value="verified">✅ Verificado</SelectItem>
                <SelectItem value="rejected">❌ Rechazado</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Fotografías */}
          <div>
            <label className="text-sm font-semibold mb-2 block flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5" /> Fotografías
            </label>
            {/* Fotos existentes */}
            {(form.photo_urls?.length > 0 || form.photo_url) && (
              <div className="flex flex-wrap gap-2 mb-2">
                {(form.photo_urls?.length > 0 ? form.photo_urls : [form.photo_url]).filter(Boolean).map((url, i) => (
                  <div key={i} className="relative group">
                    <img src={url} alt="" className="w-20 h-20 object-cover rounded-xl border border-border" />
                    <button type="button" onClick={() => removePhoto(url)}
                      className="absolute -top-1.5 -right-1.5 bg-destructive text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
            {/* Subir nuevas */}
            <label className={`flex items-center justify-center gap-2 w-full rounded-xl border-2 border-dashed px-4 py-3 cursor-pointer transition-colors ${uploading ? 'border-primary/40 bg-primary/5' : 'border-border/50 hover:border-primary/40'}`}>
              <Upload className="w-4 h-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{uploading ? 'Subiendo...' : 'Agregar más fotos'}</span>
              <input type="file" multiple accept="image/*" className="hidden" onChange={handlePhotos} disabled={uploading} />
            </label>
          </div>

          {/* Botones */}
          <div className="flex gap-2 pt-2">
            <Button onClick={handleSave} disabled={saving || uploading} className="flex-1 rounded-xl gap-2">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
              {saving ? 'Guardando...' : 'Guardar cambios'}
            </Button>
            <Button variant="outline" onClick={onClose} className="rounded-xl gap-1">
              <X className="w-4 h-4" /> Cancelar
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function ModerationPanel() {
  const { user: authUser } = useAuth();
  const queryClient = useQueryClient();
  const [filter, setFilter]   = useState('pending');
  const [sortBy, setSortBy]   = useState('date');
  const [editing, setEditing] = useState(null);
  const seo = getPageSeo('moderationPanel', 'es');

  const { data: sightings = [], isLoading } = useQuery({
    queryKey: ['sightings-for-moderation', filter, sortBy],
    queryFn: async () => {
      let results = await base44.entities.Sighting.list('-created_date', 500);
      if (filter !== 'all') results = results.filter(s => s.status === filter);
      if (sortBy === 'location') results.sort((a, b) => (a.location_name || '').localeCompare(b.location_name || ''));
      return results;
    },
  });

  const { data: historicalDocs = [], isLoading: isLoadingDocs } = useQuery({
    queryKey: ['historical-docs-moderation'],
    queryFn: () => base44.entities.HistoricalDocument.list('-created_date', 100),
  });

  const updateDocMutation = useMutation({
    mutationFn: ({ id, status }) => base44.entities.HistoricalDocument.update(id, { status }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['historical-docs-moderation'] }),
  });

  const updateSightingMutation = useMutation({
    mutationFn: ({ id, ...data }) => base44.entities.Sighting.update(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['sightings-for-moderation'] }),
  });

  const handleApprove = (s) => updateSightingMutation.mutate({ id: s.id, status: 'verified', verified_by: authUser.email });
  const handleReject  = (s) => updateSightingMutation.mutate({ id: s.id, status: 'rejected', verified_by: authUser.email });
  const handleSaveEdit = (form) => updateSightingMutation.mutateAsync({ id: form.id, ...form });

  if (!authUser || authUser.role !== 'admin') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-center text-destructive font-medium">Acceso denegado. Solo administradores.</p>
      </div>
    );
  }

  const pendingCount  = sightings.filter(s => s.status === 'pending').length;
  const verifiedCount = sightings.filter(s => s.status === 'verified').length;
  const rejectedCount = sightings.filter(s => s.status === 'rejected').length;
  const pendingDocs   = historicalDocs.filter(d => d.status === 'pending');
  const approvedDocs  = historicalDocs.filter(d => d.status === 'approved');
  const rejectedDocs  = historicalDocs.filter(d => d.status === 'rejected');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <PageMeta {...seo} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="font-heading text-3xl font-bold">Panel de Validación</h1>
        <p className="text-muted-foreground text-sm mt-1">Revisa, edita y valida avistamientos y documentos históricos</p>
      </motion.div>

      <Tabs defaultValue="especimenes" className="space-y-6">
        <TabsList className="rounded-xl">
          <TabsTrigger value="especimenes" className="rounded-lg flex items-center gap-2">
            <Fish className="w-4 h-4" /> Avistamientos
            {pendingCount > 0 && <span className="ml-1 bg-amber-500 text-white text-xs rounded-full px-1.5 py-0.5">{pendingCount}</span>}
          </TabsTrigger>
          <TabsTrigger value="documentos" className="rounded-lg flex items-center gap-2">
            <Archive className="w-4 h-4" /> Documentos Históricos
            {pendingDocs.length > 0 && <span className="ml-1 bg-amber-500 text-white text-xs rounded-full px-1.5 py-0.5">{pendingDocs.length}</span>}
          </TabsTrigger>
          <TabsTrigger value="usuarios" className="rounded-lg flex items-center gap-2">
            <Users className="w-4 h-4" /> Usuarios
          </TabsTrigger>
        </TabsList>

        {/* ── AVISTAMIENTOS ── */}
        <TabsContent value="especimenes" className="space-y-5">
          <div className="grid grid-cols-3 gap-4">
            <Card className="rounded-xl"><CardContent className="pt-5 text-center"><p className="text-2xl font-bold text-amber-600">{pendingCount}</p><p className="text-xs text-muted-foreground mt-1">Por revisar</p></CardContent></Card>
            <Card className="rounded-xl"><CardContent className="pt-5 text-center"><p className="text-2xl font-bold text-emerald-600">{verifiedCount}</p><p className="text-xs text-muted-foreground mt-1">Verificados</p></CardContent></Card>
            <Card className="rounded-xl"><CardContent className="pt-5 text-center"><p className="text-2xl font-bold text-destructive">{rejectedCount}</p><p className="text-xs text-muted-foreground mt-1">Rechazados</p></CardContent></Card>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { value: 'pending',  label: 'Por revisar', cls: 'bg-amber-100 text-amber-800' },
              { value: 'verified', label: 'Verificados',  cls: 'bg-emerald-100 text-emerald-800' },
              { value: 'rejected', label: 'Rechazados',   cls: 'bg-red-100 text-red-800' },
              { value: 'all',      label: 'Todos',        cls: 'bg-secondary text-secondary-foreground' },
            ].map(tab => (
              <button key={tab.value} onClick={() => setFilter(tab.value)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === tab.value ? tab.cls : 'text-muted-foreground hover:text-foreground'}`}>
                {tab.label}
              </button>
            ))}
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-xs text-muted-foreground">Orden:</span>
              {[{ value: 'date', label: 'Fecha' }, { value: 'location', label: 'Ubicación' }].map(o => (
                <button key={o.value} onClick={() => setSortBy(o.value)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${sortBy === o.value ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
          ) : sightings.length === 0 ? (
            <Card className="rounded-xl"><CardContent className="py-12 text-center text-muted-foreground">No hay avistamientos con este filtro.</CardContent></Card>
          ) : (
            <div className="space-y-3">
              {sightings.map((s, idx) => (
                <motion.div key={s.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.04 }}>
                  <Card className={`rounded-xl hover:shadow-md transition-shadow ${s.status === 'pending' ? 'border-amber-300' : 'border-border/50'}`}>
                    <CardContent className="py-4">
                      <div className="space-y-3">
                        {/* Title row */}
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium truncate">{s.title}</h3>
                            <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">{s.description}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            {s.status === 'verified' && <Badge className="bg-emerald-100 text-emerald-800 gap-1"><CheckCircle2 className="w-3 h-3" />Verificado</Badge>}
                            {s.status === 'pending'  && <Badge variant="outline">⏳ Por revisar</Badge>}
                            {s.status === 'rejected' && <Badge className="bg-destructive/10 text-destructive gap-1"><XCircle className="w-3 h-3" />Rechazado</Badge>}
                          </div>
                        </div>

                        {/* Meta grid */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs py-2 border-y border-border/50">
                          <div><p className="text-muted-foreground">Registrado por</p><p className="font-medium truncate">{s.created_by || '-'}</p></div>
                          <div><p className="text-muted-foreground">Fecha</p><p className="font-medium flex items-center gap-1"><Calendar className="w-3 h-3" />{s.date_observed ? format(new Date(s.date_observed), 'd MMM yy', { locale: es }) : '-'}</p></div>
                          <div><p className="text-muted-foreground">Ubicación</p><p className="font-medium flex items-center gap-1"><MapPin className="w-3 h-3" />{s.location_name || '-'}</p></div>
                          <div><p className="text-muted-foreground">Especie</p><p className="font-medium flex items-center gap-1"><Fish className="w-3 h-3" />{(s.species || '-').replace('ambystoma_', 'A. ').replace(/_/g, ' ')}</p></div>
                        </div>

                        {/* Badges */}
                        <div className="flex flex-wrap gap-1.5">
                          {s.habitat_type  && <Badge variant="outline" className="text-xs">{s.habitat_type}</Badge>}
                          {s.color_morph   && <Badge variant="outline" className="text-xs">{s.color_morph.replace('_', ' ')}</Badge>}
                          {s.health_status && <Badge variant="outline" className="text-xs">{s.health_status}</Badge>}
                          {s.specimen_count > 1 && <Badge variant="outline" className="text-xs">{s.specimen_count} esp.</Badge>}
                          {s.latitude && s.longitude && <Badge variant="outline" className="text-xs font-mono">📍 {Number(s.latitude).toFixed(4)}, {Number(s.longitude).toFixed(4)}</Badge>}
                        </div>

                        {/* Fotos */}
                        {(s.photo_url || s.photo_urls?.length > 0) && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {s.photo_url && <img src={s.photo_url} alt="" className="w-16 h-16 rounded-lg object-cover border" />}
                            {s.photo_urls?.map((url, i) => <img key={i} src={url} alt="" className="w-16 h-16 rounded-lg object-cover border" />)}
                          </div>
                        )}

                        {/* Acciones */}
                        <div className="flex flex-wrap gap-2 pt-1">
                          {/* Editar siempre disponible para admins */}
                          <Button size="sm" variant="outline" className="gap-1.5 rounded-lg"
                            onClick={() => setEditing(s)}>
                            <Pencil className="w-3 h-3" /> Editar
                          </Button>
                          {s.status === 'pending' && (
                            <>
                              <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5 rounded-lg"
                                onClick={() => handleApprove(s)} disabled={updateSightingMutation.isPending}>
                                {updateSightingMutation.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : <CheckCircle2 className="w-3 h-3" />} Aprobar
                              </Button>
                              <Button size="sm" variant="destructive" className="gap-1.5 rounded-lg"
                                onClick={() => handleReject(s)} disabled={updateSightingMutation.isPending}>
                                {updateSightingMutation.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : <XCircle className="w-3 h-3" />} Rechazar
                              </Button>
                            </>
                          )}
                          {s.status !== 'pending' && (
                            <Button size="sm" variant="outline" className="gap-1.5 rounded-lg text-amber-700 border-amber-300 hover:bg-amber-50"
                              onClick={() => updateSightingMutation.mutate({ id: s.id, status: 'pending' })}>
                              ↩ Poner en revisión
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>

        {/* ── DOCUMENTOS HISTÓRICOS ── */}
        <TabsContent value="documentos" className="space-y-5">
          <div className="grid grid-cols-3 gap-4">
            <Card className="rounded-xl"><CardContent className="pt-5 text-center"><p className="text-2xl font-bold text-amber-600">{pendingDocs.length}</p><p className="text-xs text-muted-foreground mt-1">Por revisar</p></CardContent></Card>
            <Card className="rounded-xl"><CardContent className="pt-5 text-center"><p className="text-2xl font-bold text-emerald-600">{approvedDocs.length}</p><p className="text-xs text-muted-foreground mt-1">Aprobados</p></CardContent></Card>
            <Card className="rounded-xl"><CardContent className="pt-5 text-center"><p className="text-2xl font-bold text-destructive">{rejectedDocs.length}</p><p className="text-xs text-muted-foreground mt-1">Rechazados</p></CardContent></Card>
          </div>

          {isLoadingDocs ? (
            <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
          ) : historicalDocs.length === 0 ? (
            <Card className="rounded-xl"><CardContent className="py-12 text-center text-muted-foreground">No hay documentos enviados aún.</CardContent></Card>
          ) : (
            <div className="space-y-3">
              {historicalDocs.map((doc, idx) => (
                <motion.div key={doc.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.04 }}>
                  <Card className={`rounded-xl hover:shadow-md transition-shadow ${doc.status === 'pending' ? 'border-amber-300' : 'border-border/50'}`}>
                    <CardContent className="py-4 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <span className="text-2xl shrink-0">{TYPE_ICONS[doc.document_type] || '📎'}</span>
                          <div className="min-w-0">
                            <h3 className="font-medium truncate">{doc.name}</h3>
                            <p className="text-xs text-muted-foreground">{TYPE_LABELS[doc.document_type] || 'Documento'}{doc.year ? ` · ${doc.year}` : ''}</p>
                          </div>
                        </div>
                        <div className="shrink-0">
                          {doc.status === 'approved' && <Badge className="bg-emerald-100 text-emerald-800 gap-1"><CheckCircle2 className="w-3 h-3" />Aprobado</Badge>}
                          {doc.status === 'pending'  && <Badge className="bg-amber-100 text-amber-800">⏳ Por revisar</Badge>}
                          {doc.status === 'rejected' && <Badge className="bg-destructive/10 text-destructive gap-1"><XCircle className="w-3 h-3" />Rechazado</Badge>}
                        </div>
                      </div>
                      <p className="text-sm text-foreground leading-relaxed">{doc.description}</p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs py-2 border-y border-border/50">
                        <div><p className="text-muted-foreground">Enviado por</p><p className="font-medium truncate">{doc.submitter_name || doc.submitter_email || doc.created_by}</p></div>
                        <div><p className="text-muted-foreground">Email</p><p className="font-medium truncate">{doc.submitter_email || '-'}</p></div>
                        <div><p className="text-muted-foreground">Autor</p><p className="font-medium truncate">{doc.author || '-'}</p></div>
                      </div>
                      {doc.file_urls?.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {doc.file_urls.map((url, i) => (
                            <a key={i} href={url} target="_blank" rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs text-primary border border-primary/30 rounded-lg px-2.5 py-1.5 hover:bg-primary/5">
                              <FileText className="w-3 h-3" /> Archivo {i + 1}
                            </a>
                          ))}
                        </div>
                      )}
                      {doc.status === 'pending' && (
                        <div className="flex gap-2 pt-1">
                          <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5 rounded-lg"
                            onClick={() => updateDocMutation.mutate({ id: doc.id, status: 'approved' })}
                            disabled={updateDocMutation.isPending}>
                            {updateDocMutation.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : <CheckCircle2 className="w-3 h-3" />} Aprobar
                          </Button>
                          <Button size="sm" variant="destructive" className="gap-1.5 rounded-lg"
                            onClick={() => updateDocMutation.mutate({ id: doc.id, status: 'rejected' })}
                            disabled={updateDocMutation.isPending}>
                            {updateDocMutation.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : <XCircle className="w-3 h-3" />} Rechazar
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>

        {/* ── USUARIOS ── */}
        <TabsContent value="usuarios">
          <UsersPanel />
        </TabsContent>
      </Tabs>

      {/* Edit dialog */}
      {editing && (
        <EditSightingDialog
          sighting={editing}
          onClose={() => setEditing(null)}
          onSave={handleSaveEdit}
        />
      )}
    </div>
  );
}