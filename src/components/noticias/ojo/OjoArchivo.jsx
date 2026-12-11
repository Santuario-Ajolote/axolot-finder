import React, { useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { AlertCircle, Archive, Check, Database, Download, ExternalLink, LoaderCircle, Satellite, ShieldCheck } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';

const MISSION_LABELS = {
  sentinel2: 'Sentinel-2 · óptico',
  sentinel1: 'Sentinel-1 · radar',
  landsat8_9: 'Landsat 8/9 · óptico',
};
const MISSION_KEYS = { sentinel2: 's2', sentinel1: 's1', landsat8_9: 'landsat' };
const MISSION_START = { s2: 2015, s1: 2014, landsat: 2013 };
const NOW_YEAR = new Date().getFullYear();

function pct(value) {
  return typeof value === 'number' && Number.isFinite(value) ? value.toFixed(1) + '%' : '—';
}
function indexValue(value) {
  return typeof value === 'number' && Number.isFinite(value) ? value.toFixed(3) : '—';
}

export default function OjoArchivo() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const isAdmin = user?.role === 'admin';
  const [mission, setMission] = useState('s2');
  const [year, setYear] = useState(String(NOW_YEAR));
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [filterMission, setFilterMission] = useState('all');
  const [filterYear, setFilterYear] = useState('all');

  const { data: observations = [], isLoading, isError } = useQuery({
    queryKey: ['ojo-observaciones'],
    queryFn: () => base44.entities.SatelliteObservation.list('-acquisition_date', 500),
    staleTime: 5 * 60 * 1000,
    retry: 1,
  });

  const availableYears = useMemo(() => {
    const years = [...new Set(observations.map((row) => String(row.year)).filter(Boolean))];
    return years.sort((a, b) => Number(b) - Number(a));
  }, [observations]);

  const visible = useMemo(() => observations
    .filter((row) => filterMission === 'all' || row.mission === filterMission)
    .filter((row) => filterYear === 'all' || String(row.year) === filterYear)
    .sort((a, b) => String(b.acquisition_date).localeCompare(String(a.acquisition_date))),
  [observations, filterMission, filterYear]);

  const loadYear = async () => {
    setBusy(true);
    setError('');
    setNotice('');
    setProgress('Consultando catálogo de escenas y procesando índices…');
    try {
      const response = await base44.functions.invoke('sentinelHumedal', {
        action: 'historico',
        mision: mission,
        anio: Number(year),
      });
      const result = response?.data;
      if (!result?.configured) throw new Error('La conexión con Copernicus no está configurada.');
      if (!Array.isArray(result.records) || result.records.length === 0) {
        setNotice('El catálogo no devolvió escenas con datos válidos para ese año y este polígono. La búsqueda quedó registrada como consulta, no como una observación.');
        return;
      }

      setProgress('Comprobando duplicados del mismo año…');
      const existing = await base44.entities.SatelliteObservation.filter({
        year: Number(year),
        mission: result.mission,
        aoi_code: result.aoi_code,
        processing_version: result.processing_version,
      });
      const keys = new Set((existing || []).map((row) => row.record_key));
      const fresh = result.records.filter((row) => row.record_key && !keys.has(row.record_key));
      if (fresh.length === 0) {
        setNotice('Este año y esta versión ya están en la base. No se crearon duplicados.');
        return;
      }

      let saved = 0;
      for (let i = 0; i < fresh.length; i += 4) {
        const batch = fresh.slice(i, i + 4);
        await Promise.all(batch.map((row) => {
          const clean = Object.fromEntries(Object.entries(row).filter(([, value]) =>
            value !== null && value !== undefined && !(typeof value === 'number' && !Number.isFinite(value))
          ));
          return base44.entities.SatelliteObservation.create(clean);
        }));
        saved += batch.length;
        setProgress('Guardando registros: ' + saved + ' de ' + fresh.length + '…');
      }

      await queryClient.invalidateQueries({ queryKey: ['ojo-observaciones'] });
      const partial = result.catalog_has_more ? ' El catálogo anunció una página adicional: el año debe revisarse antes de considerarlo completo.' : '';
      setNotice('Se añadieron ' + saved + ' registros de ' + MISSION_LABELS[result.mission] + ' para ' + year + '.' + partial);
    } catch (err) {
      setError(err?.message || 'No se pudo procesar el año.');
    } finally {
      setBusy(false);
      setProgress('');
    }
  };

  const downloadCsv = () => {
    if (!visible.length) return;
    const columns = [
      'acquisition_date','year','mission','aoi_code','source_collection','scene_ids',
      'cloud_coverage_pct','water_pct','vegetation_pct','ndvi_mean','ndwi_mean',
      'mndwi_mean','ndmi_mean','valid_pixel_pct','radar_vv_mean','radar_vh_mean',
      'processing_version','quality_status','source_url','notes'
    ];
    const escape = (value) => '"' + String(value ?? '').replaceAll('"', '""') + '"';
    const csv = [columns.map(escape).join(','), ...visible.map((row) => columns.map((column) =>
      escape(Array.isArray(row[column]) ? row[column].join(' | ') : row[column])
    ).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'ojo-en-el-cielo-observaciones.csv';
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="base-historica" className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="bg-[#102d2b] px-5 py-6 text-white sm:px-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-3xl">
            <p className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-lime-200"><Database className="h-4 w-4" /> Proyecto de datos · fase 1</p>
            <h2 className="mt-2 font-heading text-2xl font-black sm:text-3xl">Base histórica de escenas e indicadores</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Cada registro conserva fecha, misión, escena de catálogo, porcentaje de nubes, índices, regla de clasificación, área y versión del proceso.
              La base empieza con el polígono general de 6 × 6 km que usa hoy el observatorio; aún no representa una comparación separada entre PEX, San Gregorio y Atenco.
            </p>
          </div>
          <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-xs text-white/75">
            <p className="font-black text-white">{observations.length} registros guardados</p>
            <p className="mt-1">Fuente: catálogo y API de Copernicus Data Space</p>
            <p>Estado inicial de cada registro: provisional</p>
          </div>
        </div>
      </div>

      <div className="grid gap-5 p-5 sm:p-7 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-emerald-950"><Archive className="h-5 w-5" /><h3 className="font-heading text-lg font-black">Incorporar un año</h3></div>
          {isAdmin ? (
            <>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <label className="text-xs font-bold text-slate-700">
                  Misión
                  <select value={mission} onChange={(event) => setMission(event.target.value)} disabled={busy} className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm">
                    <option value="s2">Sentinel-2 · óptico (2015–hoy)</option>
                    <option value="s1">Sentinel-1 · radar (2014–hoy)</option>
                    <option value="landsat">Landsat 8/9 · óptico (desde 2013; sujeto a cobertura)</option>
                  </select>
                </label>
                <label className="text-xs font-bold text-slate-700">
                  Año
                  <select value={year} onChange={(event) => setYear(event.target.value)} disabled={busy} className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm">
                    {Array.from({ length: NOW_YEAR - MISSION_START[mission] + 1 }, (_, index) => NOW_YEAR - index)
                      .map((value) => <option key={value} value={value}>{value}</option>)}
                  </select>
                </label>
              </div>
              <button type="button" onClick={loadYear} disabled={busy} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-900 px-4 py-3 text-xs font-black uppercase tracking-wide text-white transition hover:bg-emerald-800 disabled:cursor-wait disabled:opacity-60">
                {busy ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                {busy ? 'Procesando archivo' : 'Consultar y guardar el año'}
              </button>
              {busy && <p aria-live="polite" className="text-xs text-slate-500">{progress}</p>}
            </>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
              <ShieldCheck className="mb-2 h-5 w-5 text-emerald-800" />
              La consulta de la base es pública. La incorporación de escenas y métricas queda reservada al equipo administrador para evitar duplicados o registros sin revisión.
            </div>
          )}
          {error && <div role="alert" className="flex gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-900"><AlertCircle className="h-4 w-4 shrink-0" />{error}</div>}
          {notice && <div aria-live="polite" className="flex gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs leading-relaxed text-emerald-950"><Check className="h-4 w-4 shrink-0" />{notice}</div>}

          <div className="space-y-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
            <p className="font-black uppercase tracking-wide">Cómo leer la primera versión</p>
            <p>Óptico: agua = MNDWI &gt; 0; vegetación densa = NDVI &gt; 0.4. Son umbrales iniciales, pendientes de calibración con observaciones de campo.</p>
            <p>Radar: VV &lt; 0.1 en escala lineal se marca como candidato a agua. Se conserva separado del óptico y no se compara como si fuera la misma medida.</p>
            <p>Landsat L1 filtra por nube estimada a nivel de escena; esta versión no aplica aún máscara de calidad por píxel. Cada fila es un mosaico estadístico diario del AOI, no un aforo ni siempre una escena aislada.</p>
          </div>
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-emerald-800">Archivo consultable</p>
              <h3 className="mt-1 font-heading text-lg font-black">Observaciones guardadas</h3>
            </div>
            <button type="button" onClick={downloadCsv} disabled={!visible.length} className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40">
              <Download className="h-3.5 w-3.5" /> Exportar CSV
            </button>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <label className="text-[11px] font-bold text-slate-600">
              Satélite
              <select value={filterMission} onChange={(event) => setFilterMission(event.target.value)} className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs">
                <option value="all">Todas las misiones</option>
                {Object.entries(MISSION_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
              </select>
            </label>
            <label className="text-[11px] font-bold text-slate-600">
              Año guardado
              <select value={filterYear} onChange={(event) => setFilterYear(event.target.value)} className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs">
                <option value="all">Todos los años</option>
                {availableYears.map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
          </div>

          {isLoading && <div className="mt-4 h-40 animate-pulse rounded-xl bg-slate-100" />}
          {isError && <p className="mt-4 rounded-lg bg-red-50 p-3 text-xs text-red-900">No se pudo leer la base histórica.</p>}
          {!isLoading && !isError && visible.length === 0 && (
            <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center">
              <Satellite className="mx-auto h-7 w-7 text-slate-400" />
              <p className="mt-2 text-sm font-bold text-slate-700">Todavía no hay registros guardados con este filtro.</p>
              <p className="mt-1 text-xs text-slate-500">Cuando se procese un año, aquí aparecerán sus fechas, métricas e identificadores de escena.</p>
            </div>
          )}
          {!isLoading && visible.length > 0 && (
            <div className="mt-4 max-h-[540px] overflow-auto rounded-xl border border-slate-200">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead className="sticky top-0 bg-slate-100 text-[9px] uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-3 py-2">Adquisición</th>
                    <th className="px-3 py-2">Misión</th>
                    <th className="px-3 py-2">Agua %</th>
                    <th className="px-3 py-2">Vegetación %</th>
                    <th className="px-3 py-2">NDVI / MNDWI</th>
                    <th className="px-3 py-2">Nube escena</th>
                    <th className="px-3 py-2">Fuente</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((row) => (
                    <tr key={row.record_key || row.id} className="border-t border-slate-100 align-top hover:bg-slate-50">
                      <td className="px-3 py-2 text-xs font-bold tabular-nums text-slate-800">{row.acquisition_date}</td>
                      <td className="px-3 py-2 text-[10px] text-slate-600">{MISSION_LABELS[row.mission] || row.mission}<span className="mt-1 block text-[9px] text-slate-400">{row.processing_version}</span></td>
                      <td className="px-3 py-2 text-xs tabular-nums">{pct(row.water_pct)}{row.mission === 'sentinel1' && <span className="mt-1 block text-[9px] text-slate-500">radar</span>}</td>
                      <td className="px-3 py-2 text-xs tabular-nums">{pct(row.vegetation_pct)}</td>
                      <td className="px-3 py-2 text-[10px] tabular-nums text-slate-600">{indexValue(row.ndvi_mean)} / {indexValue(row.mndwi_mean)}</td>
                      <td className="px-3 py-2 text-xs tabular-nums">{pct(row.cloud_coverage_pct)}</td>
                      <td className="px-3 py-2">
                        <a href={row.source_url || 'https://stac.dataspace.copernicus.eu/v1/search'} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-900 hover:underline">
                          Abrir escena <ExternalLink className="h-3 w-3" />
                        </a>
                        {Array.isArray(row.scene_ids) && row.scene_ids.length > 0 && <span className="mt-1 block max-w-[160px] break-all text-[9px] leading-tight text-slate-400">{row.scene_ids.slice(0, 2).join(' · ')}{row.scene_ids.length > 2 ? ' +' + (row.scene_ids.length - 2) : ''}</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-3 border-t border-slate-200 bg-slate-50 p-5 text-xs leading-relaxed text-slate-600 sm:grid-cols-3 sm:px-7">
        <p><strong className="text-slate-900">Persistencia.</strong> Los registros se guardan en SatelliteObservation; el identificador de misión, fecha, AOI y versión evita duplicar una consulta ya importada.</p>
        <p><strong className="text-slate-900">Cobertura espacial.</strong> El AOI actual abarca aproximadamente 6 × 6 km. La matriz aún no cuenta con las máscaras de zona descargadas y validadas.</p>
        <p><strong className="text-slate-900">Descarga.</strong> El CSV conserva datos y enlaces por registro. No sustituye los productos originales, cuya disponibilidad depende del catálogo y de la licencia de cada archivo.</p>
      </div>
    </section>
  );
}
