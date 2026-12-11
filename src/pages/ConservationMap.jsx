import React, { useState, useEffect, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import GoogleMapViewer from '@/components/maps/GoogleMapViewer.jsx';
import MapSummaryPanel from '@/components/conservation/MapSummaryPanel.jsx';
import ClimateImpactPanel from '@/components/conservation/ClimateImpactPanel.jsx';
import MapSearchBar from '@/components/maps/MapSearchBar.jsx';
import { motion, AnimatePresence } from 'framer-motion';

// Marcadores fijos de actividades
const ACTIVITY_MARKERS = [
  {
    lat: 19.2720,
    lng: -99.0180,
    title: '🌿 Voluntariado · 28 de junio · Mercado San Gregorio Atlalpulco',
    color: '#0d9488',
    type: 'activity',
    content: `<div style="min-width:280px;font-family:Arial"><strong style="font-size:14px">🌿 Voluntariado · Restauración Ecológica</strong><p style="margin:8px 0;font-size:12px;color:#666"><strong>📍 Lugar:</strong> Mercado de San Gregorio Atlalpulco, Xochimilco</p><p style="margin:8px 0;font-size:12px;color:#666"><strong>📅 Fecha:</strong> 28 de junio, 9:30 AM</p><p style="margin:8px 0;font-size:12px;color:#10b981">Santuario Ajolote · CIMA A.C.</p><a href="https://www.santuarioajolote.com/voluntariado" target="_blank" style="display:inline-block;margin-top:8px;padding:6px 14px;background:#0d9488;color:white;border-radius:8px;font-size:12px;text-decoration:none;font-weight:bold">Participar →</a></div>`
  }
];
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, TrendingDown, AlertTriangle, Users, Plus, Map, Siren, Eye, Leaf, ArrowRight, Calendar } from 'lucide-react';
import SightingDetailModal from '@/components/conservation/SightingDetailModal';
import IncidenciasPanel from '@/components/conservation/IncidenciasPanel';
import IncidenciasGallery from '@/components/conservation/IncidenciasGallery.jsx';
import AlcantarillasTab from '@/components/conservation/AlcantarillasTab';
import EnvironmentalLayers from '@/components/maps/EnvironmentalLayers';
import EnvironmentalLegend from '@/components/maps/EnvironmentalLegend';
import EnvironmentalOverlay from '@/components/maps/EnvironmentalOverlay';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import L from 'leaflet';
import { useLang } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';
import PageMeta from '@/components/SEO/PageMeta';
import { getPageSeo } from '@/lib/seoConfig';

const INCIDENT_TYPES = [
  { value: 'alcantarilla', label: '⚠️ Alcantarillas y Drenajes', emoji: '🚧', color: '#7c2d12', isNew: true },
  { value: 'drenaje', label: 'Drenaje', emoji: '🚽', color: '#6b7280' },
  { value: 'contaminacion_agua', label: 'Contaminación del agua', emoji: '☣️', color: '#dc2626' },
  { value: 'basura', label: 'Basura', emoji: '🗑️', color: '#92400e' },
  { value: 'ruido', label: 'Ruido', emoji: '🔊', color: '#d97706' },
  { value: 'lanchas_motor', label: 'Lanchas de motor', emoji: '⛵', color: '#0891b2' },
  { value: 'violencia', label: 'Violencia', emoji: '⚡', color: '#7c3aed' },
  { value: 'tala', label: 'Tala', emoji: '🪚', color: '#065f46' },
  { value: 'invasion_suelo', label: 'Invasión de suelo', emoji: '🏚️', color: '#b45309' },
  { value: 'incendio', label: 'Incendio', emoji: '🔥', color: '#ea580c' },
  { value: 'descarga_quimica', label: 'Descarga química', emoji: '🧪', color: '#be123c' },
  { value: 'pesca_ilegal', label: 'Pesca ilegal', emoji: '🎣', color: '#0e7490' },
  { value: 'maltrato_animal', label: 'Maltrato animal', emoji: '🐾', color: '#9f1239' },
  { value: 'noticia_relevante', label: 'Noticia relevante', emoji: '📰', color: '#1d4ed8' },
  { value: 'otra', label: 'Otra incidencia', emoji: '📋', color: '#374151' },
];

function getTypeInfo(value) {
  return INCIDENT_TYPES.find(t => t.value === value) || INCIDENT_TYPES[INCIDENT_TYPES.length - 1];
}

const EMPTY_FORM = {
  name: '',
  description: '',
  type: 'good',
  latitude: null,
  longitude: null,
  media_urls: [],
  organization: 'Santuario Ajolote',
  status: 'pending'
};

export default function ConservationMap() {
  const { lang: language } = useLang();
  const [mapMarkers, setMapMarkers] = useState([]);
  const [selectedTab, setSelectedTab] = useState('mapa');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTypes, setFilterTypes] = useState({
    dataType: 'all',
    category: 'all',
    status: 'all'
  });
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [mapInstance, setMapInstance] = useState(null);
  const [showAirQuality, setShowAirQuality] = useState(true);
  const [showAlerts, setShowAlerts] = useState(true);
  const [selectedSighting, setSelectedSighting] = useState(null);
  const mapRef = useRef(null);
  const queryClient = useQueryClient();

  // Fetch all data
  const { data: sightings = [] } = useQuery({
    queryKey: ['sightings'],
    queryFn: () => base44.entities.Sighting.list('-created_date', 100)
  });

  const { data: reports = [] } = useQuery({
    queryKey: ['environmental-reports'],
    queryFn: () => base44.entities.EnvironmentalReport.list('-created_date', 50)
  });

  const { data: actors = [] } = useQuery({
    queryKey: ['actors'],
    queryFn: () => base44.entities.Actor.list('-created_date', 50)
  });

  const { data: newsItems = [] } = useQuery({
    queryKey: ['map-news'],
    queryFn: () => base44.entities.HistoricalDocument.filter(
      { document_type: 'noticia_automatica', status: 'approved' },
      '-created_date',
      100
    )
  });

  const { data: sciPubs = [] } = useQuery({
    queryKey: ['map-sci-pubs'],
    queryFn: () => base44.entities.ScientificPublication.filter({ status: 'approved' }, '-created_date', 100)
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Actor.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['actors'] });
      setForm(EMPTY_FORM);
      setShowForm(false);
      setMapOpen(false);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.description) return;
    const newActor = { ...form, status: 'pending' };
    createMutation.mutate(newActor, {
      onSuccess: async (data) => {
        await base44.functions.invoke('notifyNewActor', {
          actorId: data.id
        });
      }
    });
  };

  // Build markers from sightings y actores APROBADOS
  useEffect(() => {
    const markers = sightings
      .filter(s => s.latitude && s.longitude && Math.abs(s.latitude) <= 90 && Math.abs(s.longitude) <= 180)
      .map(s => ({
        lat: s.latitude,
        lng: s.longitude,
        title: s.title || 'Avistamiento',
        color: s.status === 'verified' ? '#10b981' : s.status === 'rejected' ? '#ef4444' : '#ca8a04',
        type: 'sighting',
        content: `<div style="min-width: 250px; font-family: Arial;"><strong>${s.title}</strong><p style="margin: 5px 0; font-size: 12px; color: #666;">${s.location_name || 'Sin ubicación'}</p><p style="margin: 5px 0; font-size: 11px; color: #999;">Especímenes: ${s.specimen_count || '?'} | Hábitat: ${s.habitat_type || '?'}</p></div>`
      }));

    const reportMarkers = reports
      .filter(r => r.latitude && r.longitude && Math.abs(r.latitude) <= 90 && Math.abs(r.longitude) <= 180)
      .map(r => {
        const typeInfo = getTypeInfo((r.contamination_types || [])[0]);
        const severityColors = { critical: '#dc2626', high: '#f97316', moderate: '#fbbf24', low: '#84cc16' };
        return {
          lat: r.latitude,
          lng: r.longitude,
          title: `[REPORTE] ${r.title}`,
          color: severityColors[r.severity_level] || '#fbbf24',
          type: 'report',
          category: (r.contamination_types || [])[0] || 'otra',
          emoji: typeInfo.emoji,
          content: `<div style="min-width: 250px; font-family: Arial;"><strong>${r.title}</strong><p style="margin: 5px 0; font-size: 12px; color: #666;">${r.location || 'Sin ubicación'}</p><p style="margin: 5px 0; font-size: 11px; color: #999;">Tipo: ${typeInfo.label} | Severidad: ${r.severity_level}</p></div>`
        };
      });

    const actorMarkers = actors
      .filter(a => a.status === 'approved' && a.latitude && a.longitude && Math.abs(a.latitude) <= 90 && Math.abs(a.longitude) <= 180)
      .map(a => ({
        lat: a.latitude,
        lng: a.longitude,
        title: a.type === 'good' ? `[POSITIVO] ${a.name}` : `[NEGATIVO] ${a.name}`,
        color: a.type === 'good' ? '#3b82f6' : '#9f1239',
        type: 'actor',
        content: `<div style="min-width: 250px; font-family: Arial;"><strong>${a.name}</strong><p style="margin: 5px 0; font-size: 12px; color: #666;">${a.description || 'Sin descripción'}</p><p style="margin: 5px 0; font-size: 11px; color: #999;">Tipo: ${a.type === 'good' ? '✅ Positivo' : '❌ Negativo'}</p></div>`
      }));

    // Marcadores de noticias — posición fija en centro de Xochimilco con offset por índice
    const XOCHI_CENTER = { lat: 19.2860, lng: -99.0550 };
    const TEMA_COLORS = {
      drenajes: '#f97316', contaminacion: '#dc2626', ajolotes: '#10b981',
      crisis_hidrica: '#3b82f6', extincion: '#be123c', chinampas: '#16a34a',
      restauracion: '#0d9488', otro: '#6366f1'
    };
    const newsMarkers = newsItems.map((doc, idx) => {
      let meta = {};
      try { meta = JSON.parse(doc.admin_notes || '{}'); } catch {}
      const tema = meta.tema || 'otro';
      const color = TEMA_COLORS[tema] || '#6366f1';
      const url = meta.url || doc.file_urls?.[0] || '';
      // Offset en espiral para separar marcadores
      const angle = (idx / Math.max(newsItems.length, 1)) * 2 * Math.PI;
      const radius = 0.008 + Math.floor(idx / 8) * 0.006;
      return {
        lat: XOCHI_CENTER.lat + radius * Math.sin(angle),
        lng: XOCHI_CENTER.lng + radius * Math.cos(angle),
        title: `[NOTICIA] ${doc.name}`,
        color,
        type: 'news',
        content: `<div style="min-width:280px;font-family:Arial">
          <strong style="font-size:13px">${doc.name}</strong>
          <p style="margin:6px 0;font-size:11px;color:#666">📰 ${doc.author || 'Fuente desconocida'} · ${doc.year || ''}</p>
          <p style="margin:6px 0;font-size:12px;color:#333;line-height:1.5">${doc.description || ''}</p>
          ${url ? `<a href="${url}" target="_blank" style="display:inline-block;margin-top:8px;padding:5px 12px;background:${color};color:white;border-radius:6px;font-size:11px;text-decoration:none;font-weight:bold">Leer nota →</a>` : ''}
        </div>`
      };
    });

    // Publicaciones científicas comunitarias — icono en Xochimilco con offset distinto a noticias
    const XOCHI_SCI = { lat: 19.2820, lng: -99.0620 };
    const pubMarkers = sciPubs
      .filter(p => p.latitude && p.longitude)
      .map(pub => ({
        lat: pub.latitude,
        lng: pub.longitude,
        title: `[CIENCIA] ${pub.title}`,
        color: '#7c3aed',
        type: 'publication',
        content: `<div style="min-width:280px;font-family:Arial">
          <strong style="font-size:13px">🔬 ${pub.title}</strong>
          <p style="margin:6px 0;font-size:11px;color:#666">✍️ ${pub.authors || ''} · ${pub.institution || ''}</p>
          <p style="margin:6px 0;font-size:11px;color:#888">${pub.country || ''} · ${pub.year || ''}</p>
          <p style="margin:6px 0;font-size:12px;color:#333;line-height:1.5">${(pub.abstract || '').slice(0, 180)}${pub.abstract?.length > 180 ? '…' : ''}</p>
          ${pub.doi ? `<a href="${pub.doi.startsWith('http') ? pub.doi : 'https://doi.org/' + pub.doi}" target="_blank" style="display:inline-block;margin-top:8px;padding:5px 12px;background:#7c3aed;color:white;border-radius:6px;font-size:11px;text-decoration:none;font-weight:bold">Ver publicación →</a>` : ''}
        </div>`
      }));

    // Fallback: pubs without coords → spiral near XOCHI_SCI
    const pubsNoCoords = sciPubs.filter(p => !p.latitude || !p.longitude);
    const pubFallback = pubsNoCoords.map((pub, idx) => {
      const angle = (idx / Math.max(pubsNoCoords.length, 1)) * 2 * Math.PI;
      const radius = 0.007 + Math.floor(idx / 6) * 0.005;
      return {
        lat: XOCHI_SCI.lat + radius * Math.sin(angle),
        lng: XOCHI_SCI.lng + radius * Math.cos(angle),
        title: `[CIENCIA] ${pub.title}`,
        color: '#7c3aed',
        type: 'publication',
        content: `<div style="min-width:280px;font-family:Arial">
          <strong style="font-size:13px">🔬 ${pub.title}</strong>
          <p style="margin:6px 0;font-size:11px;color:#666">✍️ ${pub.authors || ''} · ${pub.institution || ''}</p>
          <p style="margin:6px 0;font-size:12px;color:#333;line-height:1.5">${(pub.abstract || '').slice(0, 180)}${pub.abstract?.length > 180 ? '…' : ''}</p>
          ${pub.doi ? `<a href="${pub.doi.startsWith('http') ? pub.doi : 'https://doi.org/' + pub.doi}" target="_blank" style="display:inline-block;margin-top:8px;padding:5px 12px;background:#7c3aed;color:white;border-radius:6px;font-size:11px;text-decoration:none;font-weight:bold">Ver publicación →</a>` : ''}
        </div>`
      };
    });

    setMapMarkers([...markers, ...reportMarkers, ...actorMarkers, ...ACTIVITY_MARKERS, ...newsMarkers, ...pubMarkers, ...pubFallback]);
  }, [sightings, reports, actors, newsItems, sciPubs]);

  // Función de búsqueda y filtrado
  const filteredMarkers = mapMarkers.filter(m => {
    // Filtrar por tipo de dato
    if (filterTypes.dataType !== 'all') {
      if (filterTypes.dataType === 'alcantarilla') {
        if (m.type !== 'report' || m.category !== 'alcantarilla') return false;
      } else if (filterTypes.dataType === 'activity') {
        if (m.type !== 'activity') return false;
      } else if (m.type !== filterTypes.dataType) {
        return false;
      }
    }
    
    // Filtrar por categoría (solo reportes)
    if (filterTypes.category !== 'all' && m.type === 'report' && m.category !== filterTypes.category) return false;
    
    // Filtrar por estado
    if (filterTypes.status !== 'all') {
      const statusMap = {
        verified: ['#10b981'],
        pending: ['#ca8a04'],
        approved: ['#3b82f6', '#10b981']
      };
      if (!statusMap[filterTypes.status].includes(m.color)) return false;
    }
    
    // Búsqueda por texto
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return m.title.toLowerCase().includes(query);
    }
    
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <PageMeta {...getPageSeo('mapa', language)} />
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <div>
          <h1 className="font-heading text-3xl font-bold">{t(language, 'map_title')}</h1>
          <p className="text-muted-foreground mt-1">{t(language, 'map_subtitle')}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          <div className="bg-emerald-50 dark:bg-emerald-950/30 rounded-xl p-4 border border-emerald-200 dark:border-emerald-800">
            <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold">{t(language, 'map_sightings')}</div>
            <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">{sightings.length}</div>
          </div>
          <div className="bg-red-50 dark:bg-red-950/30 rounded-xl p-4 border border-red-200 dark:border-red-800">
            <div className="text-xs text-red-600 dark:text-red-400 font-semibold">{t(language, 'map_incidents')}</div>
            <div className="text-2xl font-bold text-red-700 dark:text-red-300">{reports.length}</div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-950/30 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
            <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold">{t(language, 'map_actors')}</div>
            <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">{actors.length}</div>
          </div>
          <div className="bg-amber-50 dark:bg-amber-950/30 rounded-xl p-4 border border-amber-200 dark:border-amber-800">
            <div className="text-xs text-amber-600 dark:text-amber-400 font-semibold">{t(language, 'map_points')}</div>
            <div className="text-2xl font-bold text-amber-700 dark:text-amber-300">{mapMarkers.length}</div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-950/30 rounded-xl p-4 border border-blue-200 dark:border-blue-800">
            <div className="text-xs text-blue-600 dark:text-blue-400 font-semibold">Noticias</div>
            <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">{newsItems.length}</div>
          </div>
        </div>
      </motion.div>

      {/* Tabs - Mejorado con mejor visualización */}
      <Tabs defaultValue="mapa" className="space-y-6">
      <TabsList className="grid w-full grid-cols-7 h-auto gap-1 bg-transparent p-0">
          <TabsTrigger value="mapa" className="flex flex-col gap-0.5 rounded-md border border-blue-200 dark:border-blue-800 px-2 py-1 transition-all bg-blue-50 dark:bg-blue-950/30 hover:bg-blue-100 dark:hover:bg-blue-950/50 data-[state=active]:bg-gradient-to-b data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:border-blue-600 data-[state=active]:shadow-md">
            <MapPin className="w-3.5 h-3.5 mx-auto" />
            <span className="text-[10px] font-bold">Mapa</span>
          </TabsTrigger>
          <TabsTrigger value="avistamientos" className="flex flex-col gap-0.5 rounded-md border border-emerald-200 dark:border-emerald-800 px-2 py-1 transition-all bg-emerald-50 dark:bg-emerald-950/30 hover:bg-emerald-100 dark:hover:bg-emerald-950/50 data-[state=active]:bg-gradient-to-b data-[state=active]:from-emerald-500 data-[state=active]:to-emerald-600 data-[state=active]:text-white data-[state=active]:border-emerald-600 data-[state=active]:shadow-md">
            <img src="https://media.base44.com/images/public/6a0001949163ade945a0c48b/37cf2e8b1_conopositivo2.png" alt="Ajolote" className="w-3.5 h-3.5 mx-auto" />
            <span className="text-[10px] font-bold">Avistamientos</span>
          </TabsTrigger>
          <TabsTrigger value="resumen" className="flex flex-col gap-0.5 rounded-md border border-red-200 dark:border-red-800 px-2 py-1 transition-all bg-red-50 dark:bg-red-950/30 hover:bg-red-100 dark:hover:bg-red-950/50 data-[state=active]:bg-gradient-to-b data-[state=active]:from-red-500 data-[state=active]:to-red-600 data-[state=active]:text-white data-[state=active]:border-red-600 data-[state=active]:shadow-md">
            <AlertTriangle className="w-3.5 h-3.5 mx-auto" />
            <span className="text-[10px] font-bold">Resumen</span>
          </TabsTrigger>
          <TabsTrigger value="clima" className="flex flex-col gap-0.5 rounded-md border border-amber-200 dark:border-amber-800 px-2 py-1 transition-all bg-amber-50 dark:bg-amber-950/30 hover:bg-amber-100 dark:hover:bg-amber-950/50 data-[state=active]:bg-gradient-to-b data-[state=active]:from-amber-500 data-[state=active]:to-amber-600 data-[state=active]:text-white data-[state=active]:border-amber-600 data-[state=active]:shadow-md">
            <TrendingDown className="w-3.5 h-3.5 mx-auto" />
            <span className="text-[10px] font-bold">Clima</span>
          </TabsTrigger>
          <TabsTrigger value="actores" className="flex flex-col gap-0.5 rounded-md border border-purple-200 dark:border-purple-800 px-2 py-1 transition-all bg-purple-50 dark:bg-purple-950/30 hover:bg-purple-100 dark:hover:bg-purple-950/50 data-[state=active]:bg-gradient-to-b data-[state=active]:from-purple-500 data-[state=active]:to-purple-600 data-[state=active]:text-white data-[state=active]:border-purple-600 data-[state=active]:shadow-md">
            <Users className="w-3.5 h-3.5 mx-auto" />
            <span className="text-[10px] font-bold">Actores</span>
          </TabsTrigger>
          <TabsTrigger value="incidencias" className="flex flex-col gap-0.5 rounded-md border border-destructive/30 dark:border-destructive/50 px-2 py-1 transition-all bg-destructive/10 dark:bg-destructive/20 hover:bg-destructive/15 dark:hover:bg-destructive/30 data-[state=active]:bg-gradient-to-b data-[state=active]:from-destructive data-[state=active]:to-red-700 data-[state=active]:text-white data-[state=active]:border-destructive data-[state=active]:shadow-md">
            <Siren className="w-3.5 h-3.5 mx-auto" />
            <span className="text-[10px] font-bold">Incidencias</span>
          </TabsTrigger>
          <TabsTrigger value="alcantarillas" className="flex flex-col gap-0.5 rounded-md border border-orange-300 dark:border-orange-700 px-2 py-1 transition-all bg-orange-50 dark:bg-orange-950/30 hover:bg-orange-100 dark:hover:bg-orange-950/50 data-[state=active]:bg-gradient-to-b data-[state=active]:from-orange-600 data-[state=active]:to-red-600 data-[state=active]:text-white data-[state=active]:border-orange-600 data-[state=active]:shadow-md">
            <span className="text-sm">🚧</span>
            <span className="text-[10px] font-bold">Alcantarillas</span>
          </TabsTrigger>
        </TabsList>

        {/* Avistamientos Publicados */}
        <TabsContent value="avistamientos">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="rounded-xl bg-gradient-to-r from-emerald-700 to-emerald-900 px-5 py-4 flex items-center gap-3">
              <Eye className="w-6 h-6 text-emerald-200 flex-shrink-0" />
              <div>
                <h2 className="font-heading font-bold text-white text-lg">Avistamientos en Xochimilco</h2>
                <p className="text-emerald-100 text-xs mt-0.5">Haz clic en cualquier marcador para detalles completos · {sightings.length} registros total</p>
              </div>
            </div>

            {/* Mapa de avistamientos */}
            <div className="rounded-xl overflow-hidden border border-border shadow-lg bg-background">
              <div className="h-[500px]">
                <GoogleMapViewer
                  center={{ lat: 19.285, lng: -99.055 }}
                  zoom={13}
                  markers={sightings
                    .filter(s => s.latitude && s.longitude && Math.abs(s.latitude) <= 90 && Math.abs(s.longitude) <= 180)
                    .map(s => {
                      const desc = s.description ? `<p style="margin: 8px 0; font-size: 11px; color: #999; font-style: italic;">${s.description}</p>` : '';
                      return {
                        lat: s.latitude,
                        lng: s.longitude,
                        title: `🦎 ${s.title || 'Avistamiento'}`,
                        color: '#10b981',
                        type: 'sighting',
                        content: `<div style="min-width: 280px; font-family: Arial;"><strong style="font-size: 14px;">${s.title || 'Sin título'}</strong><p style="margin: 8px 0; font-size: 12px; color: #666;"><strong>Ubicación:</strong> ${s.location_name || 'Xochimilco, CDMX'}</p><p style="margin: 8px 0; font-size: 12px; color: #666;"><strong>Fecha:</strong> ${s.date_observed || 'Sin fecha'}</p><p style="margin: 8px 0; font-size: 12px; color: #666;"><strong>Especímenes:</strong> ${s.specimen_count || '?'}</p><p style="margin: 8px 0; font-size: 12px; color: #666;"><strong>Hábitat:</strong> ${s.habitat_type || 'Desconocido'}</p><p style="margin: 8px 0; font-size: 12px; color: #666;"><strong>Estado:</strong> ${s.health_status || 'Desconocido'}</p>${desc}</div>`
                      };
                    })}
                  height="100%"
                />
              </div>
            </div>

            {/* Lista de avistamientos */}
            <div className="space-y-3">
              <h3 className="font-bold text-lg">Registros ({sightings.length})</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[700px] overflow-y-auto pr-2">
                {sightings.length === 0 ? (
                  <p className="text-muted-foreground col-span-3 text-center py-8">Sin avistamientos registrados</p>
                ) : (
                  sightings.map(s => {
                    const photos = s.photo_urls?.length > 0 ? s.photo_urls : s.photo_url ? [s.photo_url] : [];
                    const statusColor = s.status === 'verified' ? 'bg-emerald-600' : s.status === 'rejected' ? 'bg-red-600' : 'bg-amber-500';
                    const statusLabel = s.status === 'verified' ? 'Verificado' : s.status === 'rejected' ? 'Rechazado' : 'Pendiente';
                    return (
                      <motion.button
                        key={s.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={() => setSelectedSighting(s)}
                        className="rounded-xl border border-emerald-200 dark:border-emerald-800/50 bg-emerald-50/50 dark:bg-emerald-950/20 text-left overflow-hidden hover:shadow-md hover:border-emerald-400 transition-all cursor-pointer group"
                      >
                        {photos.length > 0 ? (
                          <div className="relative h-40 bg-black overflow-hidden">
                            <img src={photos[0]} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                            {photos.length > 1 && (
                              <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-1.5 py-0.5 rounded-full">
                                +{photos.length - 1} fotos
                              </div>
                            )}
                            <div className={`absolute top-2 right-2 text-white text-xs px-2 py-0.5 rounded-full font-semibold ${statusColor}`}>
                              {statusLabel}
                            </div>
                          </div>
                        ) : (
                          <div className="h-20 bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center relative">
                            <span className="text-4xl">🦎</span>
                            <div className={`absolute top-2 right-2 text-white text-xs px-2 py-0.5 rounded-full font-semibold ${statusColor}`}>
                              {statusLabel}
                            </div>
                          </div>
                        )}
                        <div className="p-3 space-y-1.5">
                          <h4 className="font-bold text-emerald-900 dark:text-emerald-100 text-sm line-clamp-2 leading-snug">{s.title || 'Avistamiento sin título'}</h4>
                          <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                            📍 {s.location_name || 'Xochimilco'}
                          </p>
                          <div className="flex flex-wrap gap-1">
                            <span className="text-xs bg-emerald-200 dark:bg-emerald-800 px-1.5 py-0.5 rounded">📅 {s.date_observed || 'S.f.'}</span>
                            {s.specimen_count && <span className="text-xs bg-emerald-200 dark:bg-emerald-800 px-1.5 py-0.5 rounded">{s.specimen_count} esp.</span>}
                            {s.habitat_type && <span className="text-xs bg-emerald-200 dark:bg-emerald-800 px-1.5 py-0.5 rounded capitalize">{s.habitat_type}</span>}
                          </div>
                          <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium group-hover:underline">Ver detalles completos →</p>
                        </div>
                      </motion.button>
                    );
                  })
                )}
              </div>
            </div>

            <SightingDetailModal
              sighting={selectedSighting}
              open={!!selectedSighting}
              onClose={() => setSelectedSighting(null)}
            />
          </motion.div>
        </TabsContent>

        {/* Mapa Interactivo */}
        <TabsContent value="mapa">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            {/* Buscador mejorado */}
            <MapSearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              filterTypes={filterTypes}
              onFilterChange={setFilterTypes}
              categories={INCIDENT_TYPES}
              placeholder="Buscar avistamientos, reportes, actores..."
            />

            {/* Resultados */}
            <div className="text-xs text-muted-foreground">
              {filteredMarkers.length} resultado{filteredMarkers.length !== 1 ? 's' : ''} encontrados
            </div>

            {/* Mapa Frame */}
            <div className="rounded-xl overflow-hidden border border-border shadow-lg bg-background">
              <div className="h-[400px] md:h-[600px]">
                <GoogleMapViewer
                  center={{ lat: 19.285, lng: -99.055 }}
                  zoom={13}
                  markers={filteredMarkers}
                  height="100%"
                />
              </div>
            </div>

            {/* Environmental Data Buttons */}
            <EnvironmentalOverlay 
              mapCenter={{ lat: 19.285, lng: -99.055 }} 
              visible={showAirQuality || showAlerts}
            />




          </motion.div>
        </TabsContent>

        {/* Resumen Ambiental */}
        <TabsContent value="resumen">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <MapSummaryPanel />
          </motion.div>
        </TabsContent>

        {/* Impacto Climático */}
        <TabsContent value="clima">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ClimateImpactPanel />
          </motion.div>
        </TabsContent>

        {/* Incidencias Ambientales */}
        <TabsContent value="incidencias">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
            <div className="rounded-2xl bg-gradient-to-r from-red-800 to-orange-800 px-5 py-4 flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-yellow-300 flex-shrink-0" />
              <div>
                <h2 className="font-heading font-bold text-white text-lg">Incidencias Ambientales Registradas</h2>
                <p className="text-red-100 text-xs mt-0.5">Haz clic en cualquier incidencia para ver detalle completo · Actualización cada 15 segundos</p>
              </div>
            </div>
            <IncidenciasGallery />
          </motion.div>
        </TabsContent>

        {/* Alcantarillas y Drenajes */}
        <TabsContent value="alcantarillas">
          <AlcantarillasTab reports={reports} />
        </TabsContent>

        {/* Actores Ambientales */}
        <TabsContent value="actores">
          <div className="space-y-6">
            <div className="flex justify-center">
              <Dialog open={showForm} onOpenChange={setShowForm}>
                <DialogTrigger asChild>
                  <Button className="gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary hover:to-primary/70 shadow-lg hover:shadow-xl transition-all scale-100 hover:scale-105 h-11 px-6 text-base font-bold">
                    <Plus className="w-5 h-5" />
                    Agregar Nuevo Actor
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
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

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border-2 border-emerald-200 dark:border-emerald-800/50 bg-emerald-50/70 dark:bg-emerald-950/30 p-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl">✅</span>
                  <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">Positivos</span>
                </div>
                <div className="text-3xl font-bold text-emerald-800 dark:text-emerald-300">{actors.filter(a => a.type === 'good').length}</div>
              </div>
              <div className="rounded-xl border-2 border-red-200 dark:border-red-800/50 bg-red-50/70 dark:bg-red-950/30 p-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-2xl">❌</span>
                  <span className="text-sm font-semibold text-red-700 dark:text-red-400">Negativos</span>
                </div>
                <div className="text-3xl font-bold text-red-800 dark:text-red-300">{actors.filter(a => a.type === 'bad').length}</div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-6">
              {/* Columna Positivos */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">✅</span>
                  <h2 className="font-heading font-bold text-xl text-emerald-900 dark:text-emerald-100">
                    Conservación ({actors.filter(a => a.type === 'good').length})
                  </h2>
                </div>
                <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2">
                  {actors.filter(a => a.type === 'good').length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-8">Sin actores positivos</p>
                  ) : (
                    <AnimatePresence>
                      {actors.filter(a => a.type === 'good').map(actor => (
                        <motion.div
                          key={actor.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="rounded-xl border border-emerald-200 dark:border-emerald-800/50 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-bold text-base leading-snug line-clamp-2 flex-1 text-emerald-950 dark:text-emerald-100">
                              {actor.name}
                            </h3>
                            <Badge className="bg-emerald-600 text-white">✅</Badge>
                          </div>
                          <p className="text-sm text-foreground/75 leading-relaxed line-clamp-3">
                            {actor.description}
                          </p>
                          <Button variant="outline" className="w-full h-9 text-sm border-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-950/40">
                            Ver detalles
                          </Button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  )}
                </div>
              </div>

              {/* Columna Negativos */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">❌</span>
                  <h2 className="font-heading font-bold text-xl text-red-900 dark:text-red-100">
                    Amenazas ({actors.filter(a => a.type === 'bad').length})
                  </h2>
                </div>
                <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2">
                  {actors.filter(a => a.type === 'bad').length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-8">Sin actores negativos</p>
                  ) : (
                    <AnimatePresence>
                      {actors.filter(a => a.type === 'bad').map(actor => (
                        <motion.div
                          key={actor.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          className="rounded-xl border border-red-200 dark:border-red-800/50 bg-red-50/50 dark:bg-red-950/20 p-4 space-y-3"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <h3 className="font-bold text-base leading-snug line-clamp-2 flex-1 text-red-950 dark:text-red-100">
                              {actor.name}
                            </h3>
                            <Badge className="bg-red-600 text-white">❌</Badge>
                          </div>
                          <p className="text-sm text-foreground/75 leading-relaxed line-clamp-3">
                            {actor.description}
                          </p>
                          <Button variant="outline" className="w-full h-9 text-sm border-red-300 hover:bg-red-100 dark:hover:bg-red-950/40">
                            Ver detalles
                          </Button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  )}
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
      {/* Banner Voluntariado */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-3xl overflow-hidden shadow-2xl"
      >
        <div
          className="relative"
          style={{
            backgroundImage: `url('https://media.base44.com/images/public/6a0001949163ade945a0c48b/dffb437bc_DSC_0280.webp')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 via-emerald-900/80 to-teal-800/70" />
          <div className="relative z-10 px-8 py-10 md:px-12 md:py-14 flex flex-col md:flex-row items-center gap-8 justify-between">
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-400" />
                </span>
                <span className="text-green-300 text-xs font-bold uppercase tracking-widest">Próxima Actividad · Santuario Ajolote</span>
              </div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-white leading-tight">
                Únete al voluntariado<br />
                <span className="text-emerald-300">de restauración ecológica</span>
              </h2>
              <div className="flex flex-wrap gap-4 text-sm text-white/90">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-300" />
                  <span><strong>28 de junio</strong> · 9:30 AM</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-300" />
                  <span><strong>Mercado de San Gregorio Atlalpulco</strong>, Xochimilco</span>
                </div>
                <div className="flex items-center gap-2">
                  <Leaf className="w-4 h-4 text-emerald-300" />
                  <span>Restauración de canales y hábitat del ajolote</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center gap-3 shrink-0">
              <img
                src="https://media.base44.com/images/public/6a0001949163ade945a0c48b/e5481fa61_lopngbalnco.png"
                alt="Santuario Ajolote"
                className="h-20 w-auto drop-shadow-xl"
              />
              <a href="https://www.santuarioajolote.com/voluntariado" target="_blank" rel="noopener noreferrer">
                <button className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-emerald-400 hover:bg-emerald-300 text-emerald-950 font-bold text-sm transition-all shadow-lg hover:shadow-emerald-400/40 hover:scale-105">
                  <Leaf className="w-4 h-4" />
                  Participar
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}