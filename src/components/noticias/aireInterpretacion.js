import { waqiNivel } from './climaUtils';

// Qué es cada contaminante y de dónde suele venir en Xochimilco
export const CONTAMINANTE_INFO = {
  pm25: {
    nombre: 'PM2.5',
    que: 'partículas finísimas de humo y polvo que llegan al fondo del pulmón y pasan a la sangre',
    fuente: 'quema de basura y combustibles, polvo de calles y chinampas secas',
  },
  pm10: {
    nombre: 'PM10',
    que: 'polvo grueso que irrita nariz, garganta y bronquios',
    fuente: 'calles sin pavimentar, obra y suelo seco removido por el viento',
  },
  o3: {
    nombre: 'O₃',
    que: 'ozono que quema las vías respiratorias y daña las hojas de las plantas',
    fuente: 'reacción de la luz solar con gases de motores',
  },
  no2: {
    nombre: 'NO₂',
    que: 'gas de escape que inflama las vías aéreas y acidifica el agua del canal',
    fuente: 'motores de lanchas, autos y motos',
  },
  so2: {
    nombre: 'SO₂',
    que: 'gas acre que irrita los pulmones y cae como lluvia ácida al humedal',
    fuente: 'combustóleo, ladrilleras y quema de basura',
  },
  co: {
    nombre: 'CO',
    que: 'gas sin olor que le quita oxígeno a la sangre',
    fuente: 'motores encendidos sin avanzar y fogatas',
  },
};

// Nivel de un subíndice (0-500) en palabras
export const nivelSubindice = (valor) => {
  if (valor === null || valor === undefined) {
    return { label: 'Sin dato', texto: 'text-muted-foreground', borde: 'border-border/70', fondo: 'bg-muted/40' };
  }
  const v = Number(valor);
  if (v <= 50) return { label: 'Bajo', texto: 'text-emerald-700', borde: 'border-emerald-200', fondo: 'bg-emerald-50' };
  if (v <= 100) return { label: 'Medio', texto: 'text-amber-700', borde: 'border-amber-200', fondo: 'bg-amber-50' };
  if (v <= 150) return { label: 'Alto', texto: 'text-orange-700', borde: 'border-orange-200', fondo: 'bg-orange-50' };
  if (v <= 200) return { label: 'Muy alto', texto: 'text-red-700', borde: 'border-red-200', fondo: 'bg-red-50' };
  return { label: 'Extremo', texto: 'text-purple-700', borde: 'border-purple-200', fondo: 'bg-purple-50' };
};

// Lectura en una frase: qué significa el aire de esa estación y qué contamina más
export const lecturaAire = (estacion) => {
  const nivel = waqiNivel(estacion?.aqi);
  const info = CONTAMINANTE_INFO[estacion?.dominante];
  if (!info) {
    return `Índice ${nivel.label.toLowerCase()}: la estación no reporta un contaminante dominante.`;
  }
  return `Aire ${nivel.label.toLowerCase()}. Lo que más pesa es el ${info.nombre}: ${info.que}. Suele venir de ${info.fuente}.`;
};