import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudSunRain,
} from 'lucide-react';

// Zonas del humedal con coordenadas propias (no se extrapolan datos entre ellas)
export const ZONAS_XOCHIMILCO = [
  { id: 'xochimilco', name: 'Xochimilco centro', lat: 19.257, lon: -99.1053 },
  { id: 'san-gregorio', name: 'San Gregorio Atlapulco', lat: 19.2453, lon: -99.0736 },
  { id: 'cuemanco', name: 'Cuemanco', lat: 19.2761, lon: -99.0975 },
];

const WMO = {
  0: { label: 'Despejado', Icon: Sun },
  1: { label: 'Casi despejado', Icon: CloudSun },
  2: { label: 'Parcialmente nublado', Icon: CloudSun },
  3: { label: 'Nublado', Icon: Cloud },
  45: { label: 'Neblina', Icon: CloudFog },
  48: { label: 'Neblina con escarcha', Icon: CloudFog },
  51: { label: 'Llovizna ligera', Icon: CloudDrizzle },
  53: { label: 'Llovizna', Icon: CloudDrizzle },
  55: { label: 'Llovizna intensa', Icon: CloudDrizzle },
  56: { label: 'Llovizna helada', Icon: CloudDrizzle },
  57: { label: 'Llovizna helada fuerte', Icon: CloudDrizzle },
  61: { label: 'Lluvia ligera', Icon: CloudRain },
  63: { label: 'Lluvia', Icon: CloudRain },
  65: { label: 'Lluvia fuerte', Icon: CloudRain },
  66: { label: 'Lluvia helada', Icon: CloudRain },
  67: { label: 'Lluvia helada fuerte', Icon: CloudRain },
  71: { label: 'Nevada ligera', Icon: CloudSnow },
  73: { label: 'Nevada', Icon: CloudSnow },
  75: { label: 'Nevada fuerte', Icon: CloudSnow },
  80: { label: 'Chubascos', Icon: CloudSunRain },
  81: { label: 'Chubascos', Icon: CloudSunRain },
  82: { label: 'Chubascos fuertes', Icon: CloudSunRain },
  95: { label: 'Tormenta', Icon: CloudLightning },
  96: { label: 'Tormenta con granizo', Icon: CloudLightning },
  99: { label: 'Tormenta con granizo fuerte', Icon: CloudLightning },
};

export const wmo = (code) => WMO[code] || { label: 'Sin dato', Icon: Cloud };

export const iconColor = (code) => {
  if (code === 0 || code === 1) return 'text-amber-500';
  if (code === 2) return 'text-sky-500';
  if (code === 3 || code === 45 || code === 48) return 'text-slate-400';
  if (code >= 95) return 'text-indigo-600';
  if (code >= 51) return 'text-sky-600';
  return 'text-sky-500';
};

export const horaCorta = (iso) => (iso ? iso.slice(11, 16) : '');

export const diaCorto = (iso) => {
  if (!iso) return '';
  const d = new Date(`${iso}T12:00:00`);
  return d.toLocaleDateString('es-MX', { weekday: 'short' }).replace('.', '');
};

const AQI_CHIP = 'flex items-center gap-2 rounded-lg border px-2.5 py-1.5';

export const aqiChip = (aqi) => {
  if (aqi === null || aqi === undefined) return `${AQI_CHIP} border-muted bg-muted/40 text-muted-foreground`;
  if (aqi <= 20) return `${AQI_CHIP} border-emerald-200 bg-emerald-50 text-emerald-800`;
  if (aqi <= 40) return `${AQI_CHIP} border-lime-200 bg-lime-50 text-lime-800`;
  if (aqi <= 60) return `${AQI_CHIP} border-amber-200 bg-amber-50 text-amber-800`;
  if (aqi <= 80) return `${AQI_CHIP} border-orange-200 bg-orange-50 text-orange-800`;
  if (aqi <= 100) return `${AQI_CHIP} border-red-200 bg-red-50 text-red-800`;
  return `${AQI_CHIP} border-purple-200 bg-purple-50 text-purple-800`;
};

// Niveles del índice AQI de WAQI (escala 0-500)
export const waqiNivel = (aqi) => {
  const v = Number(aqi);
  if (aqi === null || aqi === undefined || Number.isNaN(v)) {
    return { label: 'Sin dato', badge: 'bg-muted text-muted-foreground', ring: 'border-border' };
  }
  if (v <= 50) return { label: 'Buena', badge: 'bg-emerald-600 text-white', ring: 'border-emerald-200' };
  if (v <= 100) return { label: 'Moderada', badge: 'bg-amber-500 text-amber-950', ring: 'border-amber-200' };
  if (v <= 150) return { label: 'Dañina · sensibles', badge: 'bg-orange-500 text-white', ring: 'border-orange-200' };
  if (v <= 200) return { label: 'Dañina', badge: 'bg-red-600 text-white', ring: 'border-red-200' };
  if (v <= 300) return { label: 'Muy dañina', badge: 'bg-purple-700 text-white', ring: 'border-purple-200' };
  return { label: 'Peligrosa', badge: 'bg-rose-900 text-white', ring: 'border-rose-300' };
};

export const NOMBRE_CONTAMINANTE = {
  pm25: 'PM2.5',
  pm10: 'PM10',
  o3: 'O₃',
  no2: 'NO₂',
  so2: 'SO₂',
  co: 'CO',
};

export const aqiInfo = (aqi) => {
  if (aqi === null || aqi === undefined) return { label: 'Sin dato', text: 'text-muted-foreground' };
  if (aqi <= 20) return { label: 'Buena', text: 'text-emerald-700' };
  if (aqi <= 40) return { label: 'Aceptable', text: 'text-lime-700' };
  if (aqi <= 60) return { label: 'Moderada', text: 'text-amber-700' };
  if (aqi <= 80) return { label: 'Mala', text: 'text-orange-700' };
  if (aqi <= 100) return { label: 'Muy mala', text: 'text-red-700' };
  return { label: 'Extrema', text: 'text-purple-700' };
};