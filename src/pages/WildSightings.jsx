import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';
import {
  Eye, MapPin, Calendar, Upload, Camera,
  CheckCircle2, Search, Filter, Dna, EyeOff, Plus, Navigation, X
} from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';
import GoogleMapViewer from '@/components/maps/GoogleMapViewer.jsx';
import MapSearchBar from '@/components/maps/MapSearchBar';

// ── SPECIES CATALOG ──────────────────────────────────────────────────────────
const AXOLOTL_SPECIES = [
  { value: 'ambystoma_mexicanum',      label: 'A. mexicanum — Ajolote de Xochimilco',        region: 'mx', cr: true  },
  { value: 'ambystoma_velasci',        label: 'A. velasci — Ajolote del Altiplano Central',  region: 'mx', cr: false },
  { value: 'ambystoma_altamirani',     label: 'A. altamirani — Ajolote de montaña',           region: 'mx', cr: true  },
  { value: 'ambystoma_andersoni',      label: 'A. andersoni — Ajolote de Zacapu',            region: 'mx', cr: true  },
  { value: 'ambystoma_taylori',        label: 'A. taylori — Ajolote de Alchichica',          region: 'mx', cr: true  },
  { value: 'ambystoma_dumerilii',      label: 'A. dumerilii — Ajolote de Pátzcuaro',         region: 'mx', cr: true  },
  { value: 'ambystoma_granulosum',     label: 'A. granulosum — Ajolote granuloso',           region: 'mx', cr: false },
  { value: 'ambystoma_lermaense',      label: 'A. lermaense — Ajolote del Lerma',            region: 'mx', cr: true  },
  { value: 'ambystoma_ordinarium',     label: 'A. ordinarium — Ajolote de Michoacán',        region: 'mx', cr: false },
  { value: 'ambystoma_silvense',       label: 'A. silvense — Ajolote de los bosques',        region: 'mx', cr: false },
  { value: 'ambystoma_amblycephalum',  label: 'A. amblycephalum — Ajolote de Zacatlán',      region: 'mx', cr: false },
  { value: 'ambystoma_bombypellum',    label: 'A. bombypellum — Ajolote suave',              region: 'mx', cr: false },
  { value: 'ambystoma_leorae',         label: 'A. leorae — Ajolote de montaña norte',        region: 'mx', cr: true  },
  { value: 'ambystoma_rivulare',       label: 'A. rivulare — Ajolote de río',                region: 'mx', cr: false },
  { value: 'ambystoma_tigrinum',       label: 'A. tigrinum — Salamandra tigre (NA)',         region: 'na', cr: false },
  { value: 'ambystoma_maculatum',      label: 'A. maculatum — Salamandra manchada (NA)',     region: 'na', cr: false },
  { value: 'ambystoma_laterale',       label: 'A. laterale — Salamandra azul (NA)',          region: 'na', cr: false },
  { value: 'ambystoma_opacum',         label: 'A. opacum — Salamandra mármol (NA)',          region: 'na', cr: false },
  { value: 'ambystoma_jeffersonianum', label: 'A. jeffersonianum — Salamandra Jefferson',    region: 'na', cr: false },
  { value: 'ambystoma_texanum',        label: 'A. texanum — Salamandra de Texas',            region: 'na', cr: false },
  { value: 'other',                    label: 'Otra especie / No identificada',               region: 'other', cr: false },
];

const HABITAT_TYPES = [
  { value: 'canal',      label: 'Canal chinampero', emoji: '🏞️' },
  { value: 'lake',       label: 'Lago / Laguna',    emoji: '🏔️' },
  { value: 'wetland',    label: 'Humedal / Ciénega',emoji: '🌿' },
  { value: 'river',      label: 'Río / Arroyo',     emoji: '🌊' },
  { value: 'captive',    label: 'Cautiverio',       emoji: '🏠' },
  { value: 'laboratory', label: 'Laboratorio',      emoji: '🔬' },
  { value: 'other',      label: 'Otro',             emoji: '📍' },
];

const HEALTH_STATUSES = [
  { value: 'healthy',  label: 'Saludable',   emoji: '✅' },
  { value: 'injured',  label: 'Lesionado',   emoji: '🩹' },
  { value: 'sick',     label: 'Enfermo',     emoji: '🤒' },
  { value: 'deceased', label: 'Fallecido',   emoji: '💀' },
  { value: 'unknown',  label: 'Desconocido', emoji: '❓' },
];

const COLOR_MORPHS = [
  { value: 'wild_type', label: 'Tipo silvestre', emoji: '🌿' },
  { value: 'leucistic',  label: 'Leucístico',    emoji: '⬜' },
  { value: 'albino',     label: 'Albino',        emoji: '🤍' },
  { value: 'melanoid',   label: 'Melanoide',     emoji: '⬛' },
  { value: 'golden',     label: 'Dorado (GFP)',  emoji: '✨' },
  { value: 'copper',     label: 'Cobre',         emoji: '🟫' },
  { value: 'chimera',    label: 'Quimera',       emoji: '🎭' },
  { value: 'pardo',      label: 'Pardo / Café',  emoji: '🟤' },
  { value: 'other',      label: 'Otro',          emoji: '🔵' },
];

const RECORD_TYPES = [
  { value: 'avistamiento_silvestre', label: 'Avistamiento silvestre', emoji: '👁️' },
];

const SEO_META = {
  es: { title: 'Avistamientos Silvestres de Ajolote | AxolotFinder', desc: 'Registra y consulta avistamientos de ajolotes silvestres de México y el mundo. Mapa interactivo en tiempo real.' },
  en: { title: 'Wild Axolotl Sightings | AxolotFinder', desc: 'Register and explore wild axolotl sightings from Mexico and around the world.' },
  fr: { title: 'Observations Sauvages d\'Axolotl | AxolotFinder', desc: 'Enregistrez et explorez les observations d\'axolotls sauvages.' },
  de: { title: 'Wilde Axolotl-Sichtungen | AxolotFinder', desc: 'Registrieren und entdecken Sie wilde Axolotl-Sichtungen.' },
  pt: { title: 'Avistamentos Silvestres de Axolote | AxolotFinder', desc: 'Registre e explore avistamentos de axolotes silvestres.' },
  ja: { title: 'アホロートル野生目撃情報 | AxolotFinder', desc: 'メキシコと世界中の野生アホロートルの目撃情報を記録・探索する。' },
  zh: { title: '野生蝾螈目击记录 | AxolotFinder', desc: '记录和探索来自墨西哥和世界各地的野生蝾螈目击信息。' },
};

const statusMap = {
  pending:  { label: 'Pendiente',  cls: 'bg-amber-100 text-amber-800' },
  verified: { label: 'Verificado', cls: 'bg-primary/10 text-primary'  },
  rejected: { label: 'Rechazado',  cls: 'bg-destructive/10 text-destructive' },
};

const EMPTY_FORM = {
  title: '', description: '', date_observed: new Date().toISOString().slice(0, 10),
  specimen_count: 1, habitat_type: '', health_status: 'unknown',
  color_morph: '', size_cm: '', species: 'ambystoma_mexicanum',
  record_type: 'avistamiento_silvestre', location_name: '',
  maps_link: '', latitude: null, longitude: null, health_notes: '',
};



// ── MAIN PAGE ─────────────────────────────────────────────────────────────────
export default function WildSightings() {
  const { lang = 'es' } = useLang() || {};
  const meta = SEO_META[lang] || SEO_META.es;
  const queryClient = useQueryClient();

  const [form, setForm]           = useState(EMPTY_FORM);
  const [photos, setPhotos]       = useState([]);
  const [uploading, setUploading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [mapPin, setMapPin]       = useState(null);
  const [gettingLocation, setGettingLocation] = useState(false);
  const [search, setSearch]       = useState('');
  const [filterHabitat, setFilterHabitat] = useState('all');
  const [filterStatus, setFilterStatus]   = useState('all');
  const [mapMarkers, setMapMarkers] = useState([]);

  const { data: sightings = [], isLoading } = useQuery({
    queryKey: ['wild-sightings'],
    queryFn: () => base44.entities.Sighting.list('-created_date', 200),
    refetchInterval: 8000,
    staleTime: 2000,
  });

  const [newAlert, setNewAlert] = useState(null);

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Sighting.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['wild-sightings'] });
      queryClient.invalidateQueries({ queryKey: ['home-sightings'] });
      setSubmitted(true);
      setForm(EMPTY_FORM);
      setPhotos([]);
      setMapPin(null);
    },
  });

  // Real-time subscription for new sightings alert
  useEffect(() => {
    const unsubscribe = base44.entities.Sighting.subscribe((event) => {
      queryClient.invalidateQueries({ queryKey: ['wild-sightings'] });
      if (event.type === 'create' && event.data?.record_type === 'avistamiento_silvestre') {
        setNewAlert(event.data);
        setTimeout(() => setNewAlert(null), 8000);
      }
    });
    return unsubscribe;
  }, [queryClient]);

  const update = (f, v) => setForm(p => ({ ...p, [f]: v }));

  const handlePhotos = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploading(true);
    const urls = await Promise.all(files.map(f => base44.integrations.Core.UploadFile({ file: f })));
    setPhotos(p => [...p, ...urls.map(u => u.file_url)]);
    setUploading(false);
    e.target.value = '';
  };

  const handleMapClick = (lat, lng) => {
    setMapPin({ lat, lng });
    setForm(p => ({ ...p, latitude: lat, longitude: lng }));
  };

  const handleGetMyLocation = () => {
    if (!navigator.geolocation) return;
    setGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        handleMapClick(lat, lng);
        setGettingLocation(false);
      },
      () => setGettingLocation(false)
    );
  };

  const handleLatLngManual = (field, val) => {
    setForm(p => ({ ...p, [field]: val }));
    const lat = field === 'latitude' ? parseFloat(val) : parseFloat(form.latitude);
    const lng = field === 'longitude' ? parseFloat(val) : parseFloat(form.longitude);
    if (!isNaN(lat) && !isNaN(lng)) setMapPin({ lat, lng });
  };

  const clearPin = () => {
    setMapPin(null);
    setForm(p => ({ ...p, latitude: null, longitude: null }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.date_observed) return;
    createMutation.mutate({
      ...form,
      latitude:       form.latitude  ? parseFloat(form.latitude)  : undefined,
      longitude:      form.longitude ? parseFloat(form.longitude) : undefined,
      specimen_count: parseInt(form.specimen_count) || 1,
      size_cm:        form.size_cm   ? parseFloat(form.size_cm)   : undefined,
      photo_urls:     photos,
      photo_url:      photos[0] || '',
      status:         'pending',
    });
  };

  const filtered = sightings.filter(s => {
    const isWildRecord = s.record_type === 'avistamiento_silvestre';
    const searchOk   = !search || s.title?.toLowerCase().includes(search.toLowerCase()) || s.location_name?.toLowerCase().includes(search.toLowerCase());
    const habitatOk  = filterHabitat === 'all' || s.habitat_type === filterHabitat;
    const statusOk   = filterStatus === 'all'  || s.status === filterStatus;
    return isWildRecord && searchOk && habitatOk && statusOk;
  });

  const withCoords = filtered.filter(s => typeof s.latitude === 'number' && typeof s.longitude === 'number');
  const total      = sightings.length;
  const verified   = sightings.filter(s => s.status === 'verified').length;
  const pending    = sightings.filter(s => s.status === 'pending').length;

  // Build markers for Google Map
  useEffect(() => {
    const markers = withCoords.map(s => {
      const isVerified = s.status === 'verified';
      return {
        lat: s.latitude,
        lng: s.longitude,
        title: s.title,
        color: isVerified ? '#10b981' : '#ca8a04',
        content: `
          <div style="min-width: 200px; font-family: Arial; font-size: 12px;">
            <strong>${s.title}</strong>
            <p style="margin: 5px 0; color: #666;">${s.location_name || 'Sin ubicación'}</p>
            <p style="margin: 5px 0; color: #666;">📅 ${s.date_observed || ''}</p>
            ${s.specimen_count > 1 ? `<p style="color: #059669; font-weight: bold;">${s.specimen_count} especímenes</p>` : ''}
            <span style="display: inline-block; margin-top: 8px; padding: 4px 8px; border-radius: 4px; background: ${isVerified ? '#dcfce7' : '#fef3c7'}; color: ${isVerified ? '#166534' : '#b45309'}; font-size: 11px;">
              ${isVerified ? '✓ Verificado' : '⏳ Pendiente'}
            </span>
          </div>
        `
      };
    });
    setMapMarkers(markers);
  }, [withCoords]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <PageMeta {...getPageSeo('ajoloteSilvestre', lang)} />

      {/* ── Header ── */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Dna className="w-5 h-5 text-primary" />
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Ciencia Ciudadana · AxolotFinder</span>
            </div>
            <h1 className="font-heading text-3xl font-bold">Avistamientos Silvestres de Ajolote</h1>
            <p className="text-muted-foreground mt-1 text-sm">Registro científico colaborativo de <em>Ambystoma</em> spp. en su hábitat natural</p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-5 flex flex-wrap gap-3">
          <div className="bg-primary/10 rounded-xl px-4 py-2 flex items-center gap-2">
            <Eye className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">{total} avistamientos registrados</span>
          </div>
          <div className="bg-emerald-50 rounded-xl px-4 py-2 flex items-center gap-2 border border-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            <span className="text-sm font-medium text-emerald-800">{verified} verificados</span>
          </div>
          {pending > 0 && (
            <div className="bg-amber-50 rounded-xl px-4 py-2 flex items-center gap-2 border border-amber-200">
              <Calendar className="w-4 h-4 text-amber-700" />
              <span className="text-sm font-medium text-amber-800">{pending} pendientes de revisión</span>
            </div>
          )}
          <div className="bg-muted rounded-xl px-4 py-2 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{withCoords.length} con ubicación en mapa</span>
          </div>
        </div>
      </motion.div>

      {/* ── Main Grid ── */}
      <div className="grid lg:grid-cols-2 gap-8 items-start">

        {/* ── FORMULARIO ── */}
        <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
          <Card className="border-primary/20 shadow-md">
            <CardContent className="pt-6">
              {submitted ? (
                <div className="text-center py-10 space-y-3">
                  <CheckCircle2 className="w-14 h-14 text-emerald-500 mx-auto" />
                  <h3 className="font-heading font-bold text-xl">¡Avistamiento registrado!</h3>
                  <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                    Tu registro fue guardado y el equipo científico de Santuario Ajolote recibirá una notificación para verificarlo.
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="outline" className="mt-4 rounded-xl gap-2">
                    <Plus className="w-4 h-4" /> Registrar otro avistamiento
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="font-heading font-bold text-lg flex items-center gap-2">
                    <Eye className="w-5 h-5 text-primary" /> Nuevo Registro de Avistamiento
                  </h2>

                  {/* Tipo de registro */}
                  <div>
                    <label className="text-sm font-semibold mb-2 block">Tipo de registro *</label>
                    <div className="grid grid-cols-3 gap-2">
                      {RECORD_TYPES.map(rt => (
                        <button key={rt.value} type="button"
                          onClick={() => update('record_type', rt.value)}
                          className={`flex flex-col items-center gap-1 px-2 py-2.5 rounded-xl border text-xs font-medium transition-all ${form.record_type === rt.value ? 'border-primary bg-primary/10 text-primary' : 'border-border/50 hover:bg-muted/50'}`}>
                          <span className="text-base">{rt.emoji}</span>
                          <span className="text-center leading-tight">{rt.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Especie */}
                  <div>
                    <label className="text-sm font-semibold mb-1 block">Especie observada *</label>
                    <select className="w-full px-3 py-2 border border-input rounded-xl text-sm bg-background"
                      value={form.species} onChange={e => update('species', e.target.value)}>
                      <optgroup label="🇲🇽 Endémicas de México">
                        {AXOLOTL_SPECIES.filter(s => s.region === 'mx').map(s => (
                          <option key={s.value} value={s.value}>{s.cr ? '🔴 ' : '🟡 '}{s.label}</option>
                        ))}
                      </optgroup>
                      <optgroup label="🌎 Norteamérica">
                        {AXOLOTL_SPECIES.filter(s => s.region === 'na').map(s => (
                          <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                      </optgroup>
                      <optgroup label="Otra">
                        {AXOLOTL_SPECIES.filter(s => s.region === 'other').map(s => (
                          <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                      </optgroup>
                    </select>
                    {AXOLOTL_SPECIES.find(s => s.value === form.species)?.cr && (
                      <p className="text-xs text-destructive mt-1">🔴 Especie en Peligro Crítico — UICN Red List</p>
                    )}
                  </div>

                  {/* Título */}
                  <div>
                    <label className="text-sm font-semibold mb-1 block">Título del avistamiento *</label>
                    <Input required placeholder="Ej: Ajolote silvestre en canal de San Gregorio"
                      value={form.title} onChange={e => update('title', e.target.value)} className="rounded-xl" />
                  </div>

                  {/* Descripción */}
                  <div>
                    <label className="text-sm font-semibold mb-1 block">Descripción detallada</label>
                    <Textarea placeholder="¿Qué observaste? Condiciones del agua, comportamiento, temperatura del hábitat..."
                      rows={3} value={form.description} onChange={e => update('description', e.target.value)} className="rounded-xl" />
                  </div>

                  {/* Fecha + Especímenes */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-semibold mb-1 block flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> Fecha observada *
                      </label>
                      <Input type="date" required value={form.date_observed}
                        onChange={e => update('date_observed', e.target.value)} className="rounded-xl" />
                    </div>
                    <div>
                      <label className="text-sm font-semibold mb-1 block">Especímenes vistos</label>
                      <Input type="number" min={1} value={form.specimen_count}
                        onChange={e => update('specimen_count', e.target.value)} className="rounded-xl" />
                    </div>
                  </div>

                  {/* Hábitat + Salud */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-semibold mb-1 block">Tipo de hábitat</label>
                      <Select value={form.habitat_type} onValueChange={v => update('habitat_type', v)}>
                        <SelectTrigger className="rounded-xl"><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                        <SelectContent>
                          {HABITAT_TYPES.map(h => <SelectItem key={h.value} value={h.value}>{h.emoji} {h.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-semibold mb-1 block">Estado de salud</label>
                      <Select value={form.health_status} onValueChange={v => update('health_status', v)}>
                        <SelectTrigger className="rounded-xl"><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                        <SelectContent>
                          {HEALTH_STATUSES.map(h => <SelectItem key={h.value} value={h.value}>{h.emoji} {h.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Morfo + Tamaño */}
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-sm font-semibold mb-1 block">Morfo de color</label>
                      <Select value={form.color_morph} onValueChange={v => update('color_morph', v)}>
                        <SelectTrigger className="rounded-xl"><SelectValue placeholder="Seleccionar" /></SelectTrigger>
                        <SelectContent>
                          {COLOR_MORPHS.map(c => <SelectItem key={c.value} value={c.value}>{c.emoji} {c.label}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-semibold mb-1 block">Tamaño estimado (cm)</label>
                      <Input type="number" step="0.1" placeholder="Ej: 20" value={form.size_cm}
                        onChange={e => update('size_cm', e.target.value)} className="rounded-xl" />
                    </div>
                  </div>

                  {/* Notas de salud */}
                  <div>
                    <label className="text-sm font-semibold mb-1 block">Notas adicionales de observación</label>
                    <Input placeholder="Ej: branquias visibles, heridas, comportamiento activo..."
                      value={form.health_notes} onChange={e => update('health_notes', e.target.value)} className="rounded-xl" />
                  </div>

                  {/* ── UBICACIÓN con mapa ── */}
                  <div className="rounded-xl border border-border/50 bg-muted/20 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-semibold flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-primary" /> Ubicación del avistamiento
                      </label>
                      <Button type="button" variant="outline" size="sm" className="rounded-lg gap-1.5 text-xs h-7"
                        onClick={handleGetMyLocation} disabled={gettingLocation}>
                        <Navigation className="w-3 h-3" />
                        {gettingLocation ? 'Obteniendo...' : 'Mi ubicación'}
                      </Button>
                    </div>

                    <Input placeholder="Nombre del lugar (ej: Canal de San Gregorio, Xochimilco)"
                      value={form.location_name} onChange={e => update('location_name', e.target.value)} className="rounded-xl" />

                    {/* Instrucción clara */}
                    <p className="text-xs text-muted-foreground bg-primary/5 rounded-lg px-3 py-2 border border-primary/10">
                      📌 <strong>Haz clic en el mapa</strong> para colocar el marcador, o usa el botón "Mi ubicación" para posicionarte automáticamente.
                    </p>



                    {/* Coordenadas — se autollenan al hacer clic y también son editables */}
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-xs text-muted-foreground mb-1 block">Latitud</label>
                        <Input type="number" step="any" placeholder="Ej: 19.28500"
                          value={form.latitude ?? ''}
                          onChange={e => handleLatLngManual('latitude', e.target.value)}
                          className="rounded-xl text-sm font-mono" />
                      </div>
                      <div>
                        <label className="text-xs text-muted-foreground mb-1 block">Longitud</label>
                        <Input type="number" step="any" placeholder="Ej: -99.05500"
                          value={form.longitude ?? ''}
                          onChange={e => handleLatLngManual('longitude', e.target.value)}
                          className="rounded-xl text-sm font-mono" />
                      </div>
                    </div>

                    {mapPin && (
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-emerald-700 font-medium">
                          ✓ Ubicación seleccionada: {mapPin.lat.toFixed(5)}, {mapPin.lng.toFixed(5)}
                        </p>
                        <button type="button" onClick={clearPin}
                          className="text-xs text-muted-foreground hover:text-destructive flex items-center gap-1">
                          <X className="w-3 h-3" /> Quitar
                        </button>
                      </div>
                    )}

                    <Input placeholder="Link de Google Maps (opcional)" value={form.maps_link}
                      onChange={e => update('maps_link', e.target.value)} className="rounded-xl text-xs" />
                  </div>

                  {/* Fotos */}
                  <div>
                    <label className="text-sm font-semibold mb-1 block flex items-center gap-1">
                      <Camera className="w-3.5 h-3.5" /> Fotografías del avistamiento
                    </label>
                    <label className={`flex items-center justify-center gap-2 w-full rounded-xl border-2 border-dashed px-4 py-3 cursor-pointer transition-colors ${uploading ? 'border-primary/40 bg-primary/5' : 'border-border/50 hover:border-primary/40'}`}>
                      <Upload className="w-4 h-4 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{uploading ? 'Subiendo imágenes...' : 'Adjuntar fotos del avistamiento'}</span>
                      <input type="file" multiple accept="image/*" className="hidden" onChange={handlePhotos} disabled={uploading} />
                    </label>
                    {photos.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {photos.map((url, i) => (
                          <div key={i} className="relative">
                            <img src={url} alt="" className="w-16 h-16 object-cover rounded-xl border border-border" />
                            <button type="button" onClick={() => setPhotos(p => p.filter((_, idx) => idx !== i))}
                              className="absolute -top-1 -right-1 bg-destructive text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">×</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Anónimo */}
                  <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-xl">
                    <button type="button" onClick={() => update('is_anonymous', !form.is_anonymous)}
                      className={`flex items-center gap-2 text-sm font-medium transition-colors ${form.is_anonymous ? 'text-primary' : 'text-muted-foreground'}`}>
                      {form.is_anonymous ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      {form.is_anonymous ? 'Reporte anónimo activado' : 'Activar reporte anónimo'}
                    </button>
                  </div>

                  <Button type="submit" className="w-full rounded-xl h-12 text-base font-semibold gap-2"
                    disabled={createMutation.isPending || uploading}>
                    <Eye className="w-4 h-4" />
                    {createMutation.isPending ? 'Registrando avistamiento...' : 'Registrar Avistamiento'}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* ── MAPA + LISTA ── */}
        <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
          {/* Buscador interactivo */}
          <MapSearchBar
            onSearch={setSearch}
            onFilterChange={(filters) => {
              setFilterHabitat(filters.habitat || 'all');
              setFilterStatus(filters.status || 'all');
            }}
            filters={{ habitat: filterHabitat, status: filterStatus }}
            filterOptions={{
              habitat: HABITAT_TYPES.map(h => h.label),
              status: ['Pendiente', 'Verificado']
            }}
          />

          {/* Google Map */}
          <GoogleMapViewer
            center={{ lat: 19.285, lng: -99.055 }}
            zoom={12}
            markers={mapMarkers}
            height="420px"
          />

          {/* Lista de avistamientos */}
          <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
            {isLoading ? (
              [1,2,3].map(i => <div key={i} className="h-16 rounded-xl bg-secondary animate-pulse" />)
            ) : filtered.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">No hay avistamientos con estos filtros</p>
            ) : filtered.slice(0, 30).map(s => {
              const st = statusMap[s.status] || statusMap.pending;
              const imgUrl = s.photo_url || (s.photo_urls && s.photo_urls[0]);
              return (
                <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl border border-border/40 bg-card hover:bg-muted/30 transition-colors">
                  {imgUrl
                    ? <img src={imgUrl} alt="" className="w-12 h-12 rounded-lg object-cover shrink-0 border border-border" />
                    : <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 text-xl">👁️</div>
                  }
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{s.title}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {s.location_name || 'Sin ubicación'} · {s.date_observed || ''}
                      {s.specimen_count > 1 && ` · ${s.specimen_count} esp.`}
                    </p>
                    {s.species && s.species !== 'other' && (
                      <p className="text-xs text-primary/70 italic truncate">
                        {AXOLOTL_SPECIES.find(sp => sp.value === s.species)?.label?.split('—')[0] || ''}
                      </p>
                    )}
                  </div>
                  <Badge className={`text-xs shrink-0 ${st.cls}`}>{st.label}</Badge>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Alert for new sightings */}
      {newAlert && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white rounded-2xl shadow-xl px-5 py-4 max-w-sm flex items-start gap-3"
        >
          <span className="text-2xl">🦎</span>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-sm">¡Nuevo avistamiento silvestre!</p>
            <p className="text-xs text-emerald-100 truncate">{newAlert.title || 'Sin título'}</p>
            {newAlert.location_name && (
              <p className="text-xs text-emerald-200 mt-0.5">📍 {newAlert.location_name}</p>
            )}
            {newAlert.specimen_count > 1 && (
              <p className="text-xs text-emerald-200">👥 {newAlert.specimen_count} especímenes</p>
            )}
          </div>
          <button onClick={() => setNewAlert(null)} className="text-emerald-200 hover:text-white ml-1 flex-shrink-0">
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </div>
  );
}