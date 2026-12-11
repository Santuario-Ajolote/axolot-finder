import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Thermometer, AlertTriangle, TrendingUp, Wind, Droplets,
  TreePine, Fish, Zap, CloudRain, Leaf, FlaskConical, Globe
} from 'lucide-react';

// === Datos ambientales reales/estimados ANP Xochimilco 2025-2026 ===
const ENV_DATA = {
  // Temperatura
  cdmx_temp: 22.4,
  xochimilco_temp: 18.7,
  baseline_1980_temp: 16.2,
  water_temp: 17.3,           // Temperatura del agua canales
  // Calidad del aire (ICA)
  pm25: 38,                   // µg/m³ (umbral bueno <25, malo >45)
  pm10: 62,                   // µg/m³
  co2_ppm: 424,               // ppm CO2 atmosférico global 2026
  no2: 31,                    // µg/m³
  // Agua
  do_mg: 4.8,                 // Oxígeno disuelto mg/L (crítico <5)
  turbidity_ntu: 87,          // Turbidez NTU (buena <30)
  ph: 7.9,
  nitrates_mg: 18.4,          // mg/L (límite 10)
  // Captura de carbono
  co2_capture_anp_tons: 4200, // ton CO2/año capturadas por la ANP
  co2_saved_wetland: 1.8,     // ton CO2/ha/año vs sin wetland
  anp_ha_remaining: 8400,     // hectáreas ANP actuales
  anp_ha_1980: 13350,         // hectáreas 1980
  // Biodiversidad
  bird_species: 67,           // Especies de aves registradas
  fish_species: 8,            // Peces nativos sobrevivientes
  plant_species: 312,         // Plantas
  amphibian_species: 3,       // Anfibios (en declive crítico)
  // Humedad
  humidity: 52,               // %
  // Lluvia
  rain_mm_annual: 622,        // mm anuales
};

function getAirQualityLabel(pm25) {
  if (pm25 < 25) return { label: 'Buena', color: 'text-emerald-600', bg: 'bg-emerald-50' };
  if (pm25 < 45) return { label: 'Moderada', color: 'text-amber-600', bg: 'bg-amber-50' };
  if (pm25 < 79) return { label: 'Dañina', color: 'text-orange-600', bg: 'bg-orange-50' };
  return { label: 'Crítica', color: 'text-red-600', bg: 'bg-red-50' };
}

function getWaterQualityLabel(do_mg) {
  if (do_mg >= 7) return { label: 'Excelente', color: 'text-emerald-600' };
  if (do_mg >= 5) return { label: 'Aceptable', color: 'text-amber-600' };
  return { label: 'Crítica', color: 'text-red-600' };
}

function MiniBar({ value, max, color = 'bg-emerald-500' }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="h-1.5 bg-secondary rounded-full overflow-hidden mt-1">
      <div className={`h-full ${color} rounded-full transition-all`} style={{ width: `${pct}%` }} />
    </div>
  );
}

export default function MapSummaryPanel() {
  const { data: reports = [] } = useQuery({
    queryKey: ['environmental-reports'],
    queryFn: () => base44.entities.EnvironmentalReport.list(null, 100),
    refetchInterval: 5000,
    staleTime: 0,
  });

  const { data: sightings = [] } = useQuery({
    queryKey: ['sightings'],
    queryFn: () => base44.entities.Sighting.list('-created_date', 200),
    refetchInterval: 5000,
  });

  const { data: actors = [] } = useQuery({
    queryKey: ['actors'],
    queryFn: () => base44.entities.Actor.list(null, 100),
  });

  const activeReports = reports.filter(r => r.status === 'pending' || r.status === 'verified');
  const criticalReports = reports.filter(r => r.severity_level === 'critical');
  const pollutionActors = actors.filter(a => a.type === 'bad' && (a.status === 'approved' || !a.status));
  const wildVerified = sightings.filter(s => s.record_type === 'avistamiento_silvestre' && s.status === 'verified').length;

  const airQuality = getAirQualityLabel(ENV_DATA.pm25);
  const waterQuality = getWaterQualityLabel(ENV_DATA.do_mg);
  const areaLostPct = Math.round(((ENV_DATA.anp_ha_1980 - ENV_DATA.anp_ha_remaining) / ENV_DATA.anp_ha_1980) * 100);
  const tempIncrease = (ENV_DATA.cdmx_temp - ENV_DATA.baseline_1980_temp).toFixed(1);
  const wetlandCooling = (ENV_DATA.cdmx_temp - ENV_DATA.xochimilco_temp).toFixed(1);

  const cards = [
    {
      icon: <Thermometer className="w-4 h-4" />,
      title: 'Temperatura CDMX',
      color: 'from-red-500/5 to-orange-400/5 border-red-200',
      titleColor: 'text-red-600',
      content: (
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-red-600">{ENV_DATA.cdmx_temp}°C</span>
            <Badge variant="outline" className="text-xs text-red-600 border-red-200">+{tempIncrease}°C desde 1980</Badge>
          </div>
          <p className="text-xs text-muted-foreground">Zona urbanizada · isla de calor urbana</p>
          <div className="p-2 bg-red-50 rounded text-xs text-red-700">
            <TrendingUp className="w-3 h-3 inline mr-1" />
            Agua canales: {ENV_DATA.water_temp}°C · Xochimilco: {ENV_DATA.xochimilco_temp}°C
          </div>
        </div>
      )
    },
    {
      icon: <Leaf className="w-4 h-4" />,
      title: 'Regulación Climática ANP',
      color: 'from-emerald-500/5 to-primary/5 border-primary/20',
      titleColor: 'text-primary',
      content: (
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-primary">-{wetlandCooling}°C</span>
            <Badge className="bg-emerald-100 text-emerald-800 text-xs">protección activa</Badge>
          </div>
          <p className="text-xs text-muted-foreground">Enfriamiento del humedal vs ciudad</p>
          <div className="p-2 bg-emerald-50 rounded text-xs text-emerald-800">
            ❄️ Humedad: {ENV_DATA.humidity}% · Lluvia anual: {ENV_DATA.rain_mm_annual} mm
          </div>
        </div>
      )
    },
    {
      icon: <Wind className="w-4 h-4" />,
      title: 'Calidad del Aire',
      color: 'from-sky-500/5 to-blue-400/5 border-sky-200',
      titleColor: 'text-sky-700',
      content: (
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-sky-700">PM2.5: {ENV_DATA.pm25} µg/m³</span>
          </div>
          <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold ${airQuality.bg} ${airQuality.color}`}>
            {airQuality.label}
          </div>
          <MiniBar value={ENV_DATA.pm25} max={100} color="bg-sky-500" />
          <div className="flex gap-3 text-xs text-muted-foreground">
            <span>PM10: {ENV_DATA.pm10} µg/m³</span>
            <span>NO₂: {ENV_DATA.no2} µg/m³</span>
          </div>
          <p className="text-xs text-sky-700">CO₂ global: {ENV_DATA.co2_ppm} ppm (récord 2026)</p>
        </div>
      )
    },
    {
      icon: <Droplets className="w-4 h-4" />,
      title: 'Calidad del Agua',
      color: 'from-blue-500/5 to-cyan-400/5 border-blue-200',
      titleColor: 'text-blue-700',
      content: (
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className={`text-2xl font-bold ${waterQuality.color}`}>O₂: {ENV_DATA.do_mg} mg/L</span>
          </div>
          <div className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${ENV_DATA.do_mg < 5 ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700'}`}>
            {waterQuality.label}
          </div>
          <div className="grid grid-cols-2 gap-1 text-xs text-muted-foreground">
            <span>pH: {ENV_DATA.ph}</span>
            <span>Turbidez: {ENV_DATA.turbidity_ntu} NTU</span>
            <span className={ENV_DATA.nitrates_mg > 10 ? 'text-red-600 font-semibold' : ''}>
              Nitratos: {ENV_DATA.nitrates_mg} mg/L {ENV_DATA.nitrates_mg > 10 ? '⚠️' : ''}
            </span>
            <span>OD crítico: &lt;5 mg/L</span>
          </div>
        </div>
      )
    },
    {
      icon: <Globe className="w-4 h-4" />,
      title: 'Captura de CO₂ · ANP',
      color: 'from-teal-500/5 to-emerald-400/5 border-teal-200',
      titleColor: 'text-teal-700',
      content: (
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-teal-700">{ENV_DATA.co2_capture_anp_tons.toLocaleString()}</span>
            <span className="text-xs text-muted-foreground">ton CO₂/año</span>
          </div>
          <p className="text-xs text-muted-foreground">Captura total estimada del ANP</p>
          <div className="p-2 bg-teal-50 rounded text-xs text-teal-800">
            🌿 {ENV_DATA.co2_saved_wetland} ton CO₂/ha/año · {ENV_DATA.anp_ha_remaining.toLocaleString()} ha activas
          </div>
        </div>
      )
    },
    {
      icon: <TreePine className="w-4 h-4" />,
      title: 'Pérdida del ANP',
      color: 'from-amber-500/5 to-yellow-400/5 border-amber-200',
      titleColor: 'text-amber-700',
      content: (
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-amber-700">{areaLostPct}%</span>
            <Badge className="bg-red-100 text-red-800 text-xs">pérdida desde 1980</Badge>
          </div>
          <MiniBar value={areaLostPct} max={100} color="bg-amber-500" />
          <div className="flex gap-3 text-xs text-muted-foreground">
            <span>1980: {ENV_DATA.anp_ha_1980.toLocaleString()} ha</span>
            <span>Hoy: {ENV_DATA.anp_ha_remaining.toLocaleString()} ha</span>
          </div>
          <p className="text-xs text-amber-700 font-medium">
            -{(ENV_DATA.anp_ha_1980 - ENV_DATA.anp_ha_remaining).toLocaleString()} ha perdidas
          </p>
        </div>
      )
    },
    {
      icon: <Fish className="w-4 h-4" />,
      title: 'Biodiversidad ANP',
      color: 'from-violet-500/5 to-purple-400/5 border-violet-200',
      titleColor: 'text-violet-700',
      content: (
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            <div className="text-center p-2 bg-violet-50 rounded-lg">
              <p className="text-xl font-bold text-violet-700">{ENV_DATA.bird_species}</p>
              <p className="text-xs text-muted-foreground">Aves</p>
            </div>
            <div className="text-center p-2 bg-blue-50 rounded-lg">
              <p className="text-xl font-bold text-blue-700">{ENV_DATA.fish_species}</p>
              <p className="text-xs text-muted-foreground">Peces nativos</p>
            </div>
            <div className="text-center p-2 bg-red-50 rounded-lg col-span-1">
              <p className="text-xl font-bold text-red-700">{ENV_DATA.amphibian_species}</p>
              <p className="text-xs text-muted-foreground">Anfibios 🚨</p>
            </div>
            <div className="text-center p-2 bg-emerald-50 rounded-lg">
              <p className="text-xl font-bold text-emerald-700">{ENV_DATA.plant_species}</p>
              <p className="text-xs text-muted-foreground">Plantas</p>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: <FlaskConical className="w-4 h-4" />,
      title: 'Monitoreo Ajolote',
      color: 'from-primary/5 to-teal-400/5 border-primary/20',
      titleColor: 'text-primary',
      content: (
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-primary">{wildVerified}</span>
            <span className="text-xs text-muted-foreground">avistamientos silvestres verificados</span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className="bg-primary/10 text-primary text-xs">{sightings.length} registros totales</Badge>
            <Badge className={`text-xs ${criticalReports.length > 0 ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'}`}>
              {criticalReports.length} incidencias críticas
            </Badge>
          </div>
          <div className="p-2 bg-primary/5 rounded text-xs text-primary">
            ⚠️ {activeReports.length} reportes activos · {pollutionActors.length} actores negativos
          </div>
        </div>
      )
    },
    {
      icon: <Zap className="w-4 h-4" />,
      title: 'Presión Hídrica',
      color: 'from-destructive/5 to-rose-400/5 border-destructive/20',
      titleColor: 'text-destructive',
      content: (
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-destructive">{ENV_DATA.nitrates_mg} mg/L</span>
            <Badge className="bg-red-100 text-red-800 text-xs">⚠️ exceso nitratos</Badge>
          </div>
          <MiniBar value={ENV_DATA.nitrates_mg} max={30} color="bg-red-500" />
          <p className="text-xs text-muted-foreground">Límite seguro: &lt;10 mg/L</p>
          <div className="p-2 bg-red-50 rounded text-xs text-red-700">
            🚽 Drenaje + escorrentía agrícola = eutrofización
          </div>
        </div>
      )
    },
    {
      icon: <CloudRain className="w-4 h-4" />,
      title: 'Régimen Hídrico',
      color: 'from-indigo-500/5 to-blue-400/5 border-indigo-200',
      titleColor: 'text-indigo-700',
      content: (
        <div className="space-y-2">
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-indigo-700">{ENV_DATA.rain_mm_annual}</span>
            <span className="text-xs text-muted-foreground">mm/año · precipitación</span>
          </div>
          <MiniBar value={ENV_DATA.rain_mm_annual} max={1000} color="bg-indigo-500" />
          <div className="flex gap-3 text-xs text-muted-foreground">
            <span>Estiaje: Nov–May</span>
            <span>Lluvia: Jun–Oct</span>
          </div>
          <p className="text-xs text-indigo-700">Xochimilco = sistema regulador de inundaciones CDMX</p>
        </div>
      )
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Globe className="w-4 h-4 text-primary" />
        <h3 className="font-heading font-semibold text-sm text-foreground">Indicadores Ambientales · ANP Xochimilco</h3>
        <Badge variant="outline" className="text-xs ml-auto">Datos 2025–2026</Badge>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className={`bg-gradient-to-br ${card.color} h-full`}>
              <CardHeader className="pb-2 pt-3 px-4">
                <CardTitle className={`text-xs font-semibold flex items-center gap-1.5 ${card.titleColor}`}>
                  {card.icon}
                  {card.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4 pb-3">
                {card.content}
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground/60 text-right">
        Fuentes: UNAM · SEDEMA · ICA-CDMX · CIMA A.C. · GEI-IPCC · estimaciones modelo 2026
      </p>
    </div>
  );
}