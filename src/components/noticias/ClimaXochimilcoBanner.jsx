import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MapPin, RefreshCw, CloudSun, Sunrise, Sunset } from 'lucide-react';
import { ZONAS_XOCHIMILCO, wmo, iconColor } from './climaUtils';
import ClimaMetricas from './ClimaMetricas';
import ClimaPronostico from './ClimaPronostico';

// Open-Meteo se consulta desde el navegador (CORS abierto): así cada visita usa su propia
// cuota y el servidor compartido no agota el límite diario del servicio gratuito.
const fetchZonas = async () => {
  const lats = ZONAS_XOCHIMILCO.map((z) => z.lat).join(',');
  const lons = ZONAS_XOCHIMILCO.map((z) => z.lon).join(',');

  const climaUrl =
    `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}` +
    '&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_gusts_10m,is_day' +
    '&hourly=temperature_2m,precipitation_probability,weather_code' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max,sunrise,sunset' +
    '&timezone=America%2FMexico_City&forecast_days=4&wind_speed_unit=kmh';

  const aireUrl =
    `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lats}&longitude=${lons}` +
    '&current=pm2_5,pm10,european_aqi&timezone=America%2FMexico_City';

  const [climaRes, aireRes] = await Promise.all([fetch(climaUrl), fetch(aireUrl).catch(() => null)]);
  if (!climaRes.ok) throw new Error('No se pudo consultar el clima');

  const climaRaw = await climaRes.json();
  const clima = Array.isArray(climaRaw) ? climaRaw : [climaRaw];

  let aire = [];
  if (aireRes && aireRes.ok) {
    const aireRaw = await aireRes.json();
    aire = Array.isArray(aireRaw) ? aireRaw : [aireRaw];
  }

  return ZONAS_XOCHIMILCO.map((zona, i) => {
    const c = clima[i] || {};
    const nowTime = c.current?.time || '';
    const times = c.hourly?.time || [];
    let start = times.findIndex((t) => t >= nowTime);
    if (start < 0) start = 0;

    const hourly = times.slice(start, start + 10).map((t, k) => ({
      time: t,
      temp: c.hourly?.temperature_2m?.[start + k] ?? null,
      rain: c.hourly?.precipitation_probability?.[start + k] ?? null,
      code: c.hourly?.weather_code?.[start + k] ?? null,
    }));

    const daily = (c.daily?.time || []).map((d, k) => ({
      date: d,
      code: c.daily?.weather_code?.[k] ?? null,
      max: c.daily?.temperature_2m_max?.[k] ?? null,
      min: c.daily?.temperature_2m_min?.[k] ?? null,
      rain: c.daily?.precipitation_probability_max?.[k] ?? null,
      uv: c.daily?.uv_index_max?.[k] ?? null,
      sunrise: c.daily?.sunrise?.[k] ?? null,
      sunset: c.daily?.sunset?.[k] ?? null,
    }));

    return {
      id: zona.id,
      name: zona.name,
      current: {
        time: nowTime,
        temp: c.current?.temperature_2m ?? null,
        feels: c.current?.apparent_temperature ?? null,
        humidity: c.current?.relative_humidity_2m ?? null,
        precipitation: c.current?.precipitation ?? null,
        wind: c.current?.wind_speed_10m ?? null,
        gust: c.current?.wind_gusts_10m ?? null,
        code: c.current?.weather_code ?? null,
      },
      hourly,
      daily,
      air: aire[i]?.current ?? null,
    };
  });
};

export default function ClimaXochimilcoBanner() {
  const [zonaId, setZonaId] = useState(ZONAS_XOCHIMILCO[0].id);

  const { data: zonas = [], isLoading, isError, isFetching, refetch } = useQuery({
    queryKey: ['clima-xochimilco'],
    queryFn: fetchZonas,
    staleTime: 10 * 60 * 1000,
    refetchInterval: 15 * 60 * 1000,
    retry: 1,
  });

  const zona = zonas.find((z) => z.id === zonaId) || zonas[0];
  const { Icon, label } = wmo(zona?.current?.code);
  const hoy = zona?.daily?.[0] || {};
  const hora = (iso) => (iso ? iso.slice(11, 16) : '—');

  return (
    <section className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
      {/* Cabecera */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-gradient-to-r from-primary via-primary to-teal-700 px-3 py-1.5 text-primary-foreground sm:px-4">
        <div className="flex items-center gap-2">
          <CloudSun className="h-4 w-4" />
          <p className="font-heading text-[13px] font-black uppercase leading-none tracking-[0.1em] sm:text-sm">
            El tiempo en Xochimilco
          </p>
          <span className="hidden text-[9px] font-semibold uppercase tracking-[0.16em] text-primary-foreground/70 sm:inline">
            · Observatorio del Humedal
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-red-600 px-1.5 py-0.5 text-[9px] font-black uppercase tracking-[0.14em] text-white">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
            En vivo
          </span>
          <button
            onClick={() => refetch()}
            aria-label="Actualizar el clima"
            className="rounded-full bg-primary-foreground/15 p-1 transition hover:bg-primary-foreground/25"
          >
            <RefreshCw className={`h-3 w-3 ${isFetching ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {isLoading && (
        <div className="grid gap-2 p-3 sm:grid-cols-[180px_1fr]">
          <div className="h-20 animate-pulse rounded-lg bg-secondary" />
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-11 animate-pulse rounded-lg bg-secondary" />
            ))}
          </div>
        </div>
      )}

      {isError && !isLoading && (
        <div className="px-4 py-5 text-center">
          <p className="font-heading text-sm font-bold text-foreground">No pudimos cargar el tiempo en este momento</p>
          <p className="mt-1 text-xs text-muted-foreground">El servicio meteorológico no respondió. Intenta de nuevo en unos minutos.</p>
          <button
            onClick={() => refetch()}
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-primary-foreground"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Reintentar
          </button>
        </div>
      )}

      {zona && !isLoading && !isError && (
        <>
          {/* Zonas */}
          <div className="flex flex-wrap items-center gap-1 border-b border-border bg-muted/40 px-3 py-1.5 sm:px-4">
            <MapPin className="h-3 w-3 text-muted-foreground" />
            {ZONAS_XOCHIMILCO.map((z) => (
              <button
                key={z.id}
                onClick={() => setZonaId(z.id)}
                className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide transition ${
                  z.id === zona.id ? 'bg-foreground text-background' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {z.name}
              </button>
            ))}
            <span className="ml-auto flex items-center gap-2 text-[10px] font-semibold text-muted-foreground">
              <span className="inline-flex items-center gap-0.5 text-amber-600">
                <Sunrise className="h-3 w-3" />
                {hora(hoy.sunrise)}
              </span>
              <span className="inline-flex items-center gap-0.5 text-orange-600">
                <Sunset className="h-3 w-3" />
                {hora(hoy.sunset)}
              </span>
              <span className="uppercase tracking-wide">{hora(zona.current.time)} h</span>
            </span>
          </div>

          {/* Ahora + indicadores */}
          <div className="grid gap-2 p-3 sm:grid-cols-[180px_1fr] sm:items-stretch sm:p-3.5">
            <div className="flex items-center gap-3 rounded-lg bg-gradient-to-br from-sky-100 via-cyan-50 to-amber-50 px-3 py-2">
              <Icon className={`h-11 w-11 flex-shrink-0 ${iconColor(zona.current.code)}`} strokeWidth={1.5} />
              <div>
                <p className="font-heading text-4xl font-black leading-none tabular-nums text-foreground">
                  {Math.round(zona.current.temp ?? 0)}°
                  <span className="align-top text-base font-bold text-muted-foreground">C</span>
                </p>
                <p className="mt-0.5 text-[11px] font-bold leading-tight text-foreground">{label}</p>
                <p className="text-[10px] leading-tight text-muted-foreground">
                  Sens {Math.round(zona.current.feels ?? 0)}° · {Math.round(hoy.max ?? 0)}° / {Math.round(hoy.min ?? 0)}°
                </p>
              </div>
            </div>

            <ClimaMetricas zona={zona} />
          </div>

          <ClimaPronostico zona={zona} />

          {/* Fuente */}
          <div className="flex items-center justify-between gap-2 border-t border-border bg-muted/30 px-3 py-1 sm:px-4">
            <p className="text-[9px] leading-tight text-muted-foreground">
              Modelos de <span className="font-semibold text-foreground">Open-Meteo</span>: estimaciones, no mediciones de estación local.
            </p>
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 text-[9px] font-bold uppercase tracking-wider text-primary hover:underline"
            >
              Fuente
            </a>
          </div>
        </>
      )}
    </section>
  );
}