import React from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend, BarChart, Bar, Cell, ComposedChart, ReferenceLine,
} from 'recharts';
import { Activity, TrendingDown, BarChart3, FlaskConical } from 'lucide-react';
import { PARAMETROS_COLORIMETRICOS, PARAMETROS_ELECTROQUIMICOS, EVENTOS, RESUMEN_DIFERENCIAS } from '@/lib/informeColorimetriaContent';

const EVENTO_LABELS = EVENTOS.map(e => e.etiqueta);

// ─── Candlestick (Velas) personalizado ───
function buildCandlestickData(param) {
  return {
    open: param.ext[0],
    close: param.ext[param.ext.length - 1],
    high: Math.max(...param.ext),
    low: Math.min(...param.ext),
    openInt: param.int[0],
    closeInt: param.int[param.int.length - 1],
    highInt: Math.max(...param.int),
    lowInt: Math.min(...param.int),
  };
}

function CandlestickSVG({ data, x, y, width, yMax, yMin }) {
  const range = yMax - yMin || 1;
  const scale = (val) => y + yMax - val; // invertido
  const cx = x + width / 2;
  const bodyW = Math.max(width * 0.4, 6);
  const openY = scale(data.open);
  const closeY = scale(data.close);
  const highY = scale(data.high);
  const lowY = scale(data.low);
  const bodyTop = Math.min(openY, closeY);
  const bodyH = Math.max(Math.abs(closeY - openY), 2);
  const isUp = data.close >= data.open;
  const color = isUp ? '#dc2626' : '#059669';
  return (
    <g>
      <line x1={cx} y1={highY} x2={cx} y2={lowY} stroke={color} strokeWidth={1.5} />
      <rect x={cx - bodyW / 2} y={bodyTop} width={bodyW} height={bodyH} fill={color} fillOpacity={0.7} stroke={color} strokeWidth={1} rx={2} />
    </g>
  );
}

export function CandlestickChart({ lang }) {
  const params = [...PARAMETROS_COLORIMETRICOS, ...PARAMETROS_ELECTROQUIMICOS];
  const charts = params.filter(p => p.ext && p.int);
  const numCharts = charts.length;
  const cols = numCharts > 10 ? 4 : 3;
  const colW = 100 / cols;
  const chartH = 120;
  const padding = { top: 20, bottom: 30, left: 10, right: 10 };
  const innerH = chartH - padding.top - padding.bottom;
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-4 sm:p-6">
      <div className="flex items-center gap-2 mb-3">
        <BarChart3 className="w-5 h-5 text-emerald-600" />
        <h4 className="font-heading text-base sm:text-lg font-bold text-emerald-900">
          {lang === 'es' ? 'Gráficas de Rango (Velas) — Variabilidad por Parámetro' : 'Range Charts (Candlesticks) — Variability by Parameter'}
        </h4>
      </div>
      <p className="text-xs text-muted-foreground mb-3">
        {lang === 'es'
          ? 'Cada vela representa el rango de valores (mínimo a máximo) durante 9 eventos de muestreo. Rojo = Exterior, Verde = Interior. La mecha superior indica el valor máximo; la inferior el mínimo; el cuerpo va del primer al último valor medido.'
          : 'Each candle represents the value range (min to max) across 9 sampling events. Red = Exterior, Green = Interior. Upper wick = max value; lower wick = min; body spans from first to last measured value.'}
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {charts.map((param) => {
          const data = buildCandlestickData(param);
          const allVals = [...param.ext, ...param.int];
          const yMax = Math.max(...allVals) * 1.15;
          const yMin = Math.min(...allVals) * 0.85;
          return (
            <div key={param.key} className="bg-gray-50 rounded-lg p-2 border border-gray-100">
              <div className="text-[10px] font-bold text-gray-700 mb-1 truncate" title={param.label}>{param.label}</div>
              <svg viewBox={`0 0 100 ${chartH}`} className="w-full" style={{ height: chartH }}>
                <line x1="0" y1={padding.top + innerH / 2} x2="100" y2={padding.top + innerH / 2} stroke="#e5e7eb" strokeWidth="0.5" strokeDasharray="2 2" />
                <CandlestickSVG data={data} x={30} y={padding.top} width={20} yMax={yMax} yMin={yMin} />
                <CandlestickSVG data={{ open: data.openInt, close: data.closeInt, high: data.highInt, low: data.lowInt }} x={60} y={padding.top} width={20} yMax={yMax} yMin={yMin} />
                <text x="40" y={chartH - 5} textAnchor="middle" fontSize="6" fill="#9ca3af">Ext</text>
                <text x="70" y={chartH - 5} textAnchor="middle" fontSize="6" fill="#9ca3af">Int</text>
                <text x="95" y={padding.top + 2} textAnchor="end" fontSize="5" fill="#9ca3af">{yMax.toFixed(1)}</text>
                <text x="95" y={chartH - 12} textAnchor="end" fontSize="5" fill="#9ca3af">{yMin.toFixed(1)}</text>
              </svg>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

// ─── Trend chart (líneas de tendencia por parámetro) ───
function buildChartData(param) {
  return EVENTOS.map((ev, i) => ({
    evento: ev.etiqueta,
    fecha: ev.fecha,
    Exterior: param.ext[i],
    Interior: param.int[i],
  }));
}

export function TrendChart({ param, color = '#059669', height = 280 }) {
  const data = buildChartData(param);
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-2">
        <Activity className="w-4 h-4 text-emerald-600" />
        <h4 className="font-heading text-sm sm:text-base font-bold text-emerald-900">
          {param.label} {param.unidad && <span className="text-xs text-muted-foreground">({param.unidad})</span>}
        </h4>
      </div>
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e7e4" />
          <XAxis dataKey="evento" tick={{ fontSize: 10 }} stroke="#6b7280" />
          <YAxis tick={{ fontSize: 10 }} stroke="#6b7280" />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #d1fae5' }} formatter={(v) => [v, '']} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Line type="monotone" dataKey="Exterior" stroke="#0891b2" strokeWidth={2.5} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="Interior" stroke={color} strokeWidth={2.5} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
      <p className="text-[10px] text-muted-foreground mt-2">
        Exterior &gt; Interior en {param.ratio_ext_int} de 9 eventos
      </p>
    </motion.div>
  );
}

export function DiferenciaBarChart() {
  const data = RESUMEN_DIFERENCIAS.map(r => ({
    param: r.param.length > 12 ? r.param.substring(0, 10) + '…' : r.param,
    full: r.param,
    pct: r.pct,
  }));
  const barColor = (pct) => pct === 100 ? '#059669' : pct >= 67 ? '#10b981' : pct >= 33 ? '#f59e0b' : '#d1d5db';
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-2">
        <TrendingDown className="w-4 h-4 text-emerald-600" />
        <h4 className="font-heading text-sm sm:text-base font-bold text-emerald-900">
          % de eventos donde Exterior &gt; Interior
        </h4>
      </div>
      <ResponsiveContainer width="100%" height={350}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e7e4" />
          <XAxis dataKey="param" tick={{ fontSize: 9 }} angle={-45} textAnchor="end" height={60} stroke="#6b7280" />
          <YAxis tick={{ fontSize: 10 }} stroke="#6b7280" domain={[0, 100]} />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} formatter={(v, _k, p) => [`${v}%`, p?.payload?.full || '']} />
          <Bar dataKey="pct" radius={[4, 4, 0, 0]}>
            {data.map((entry, idx) => <Cell key={idx} fill={barColor(entry.pct)} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export function ConductividadTDSChart() {
  const cond = PARAMETROS_ELECTROQUIMICOS.find(p => p.key === 'conductividad');
  const tds = PARAMETROS_ELECTROQUIMICOS.find(p => p.key === 'tds');
  const data = EVENTOS.map((ev, i) => ({
    evento: ev.etiqueta,
    'Cond. Ext': cond.ext[i],
    'Cond. Int': cond.int[i],
    'TDS Ext': tds.ext[i],
    'TDS Int': tds.int[i],
  }));
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-2">
        <Activity className="w-4 h-4 text-emerald-600" />
        <h4 className="font-heading text-sm sm:text-base font-bold text-emerald-900">
          Conductividad (µS/cm) y TDS (ppm)
        </h4>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e7e4" />
          <XAxis dataKey="evento" tick={{ fontSize: 10 }} stroke="#6b7280" />
          <YAxis tick={{ fontSize: 10 }} stroke="#6b7280" />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
          <Legend wrapperStyle={{ fontSize: 10 }} />
          <Line type="monotone" dataKey="Cond. Ext" stroke="#0891b2" strokeWidth={2} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="Cond. Int" stroke="#06b6d4" strokeWidth={2} dot={{ r: 3 }} strokeDasharray="5 5" />
          <Line type="monotone" dataKey="TDS Ext" stroke="#d97706" strokeWidth={2} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="TDS Int" stroke="#fbbf24" strokeWidth={2} dot={{ r: 3 }} strokeDasharray="5 5" />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

export function EcoliChart({ lang }) {
  const data = [
    { punto: 'P1\nExt', positivo: 2, negativo: 0, nulo: 7 },
    { punto: 'P2\nInt', positivo: 0, negativo: 2, nulo: 7 },
    { punto: 'P3\nMed', positivo: 2, negativo: 0, nulo: 7 },
    { punto: 'P4\nAte', positivo: 2, negativo: 0, nulo: 7 },
  ];
  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-4 sm:p-5">
      <div className="flex items-center gap-2 mb-2">
        <FlaskConical className="w-4 h-4 text-red-600" />
        <h4 className="font-heading text-sm sm:text-base font-bold text-emerald-900">
          E. coli — Detección por Punto (sep-nov 2024)
        </h4>
      </div>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e7e4" />
          <XAxis dataKey="punto" tick={{ fontSize: 10 }} stroke="#6b7280" />
          <YAxis tick={{ fontSize: 10 }} stroke="#6b7280" label={{ value: 'Eventos', angle: -90, position: 'insideLeft', style: { fontSize: 10 } }} />
          <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
          <Legend wrapperStyle={{ fontSize: 10 }} />
          <Bar dataKey="positivo" name="Positivo" stackId="a" fill="#dc2626" radius={[0, 0, 0, 0]} />
          <Bar dataKey="negativo" name="Negativo" stackId="a" fill="#059669" radius={[0, 0, 0, 0]} />
          <Bar dataKey="nulo" name="No analizado" stackId="a" fill="#d1d5db" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      <p className="text-[10px] text-muted-foreground mt-2">
        {lang === 'es'
          ? 'Los 3 puntos exteriores (P1, P3, P4) dieron positivo a E. coli en los primeros dos muestreos. El punto interior (P2) dentro del biofiltro resultó negativo.'
          : 'All 3 exterior points (P1, P3, P4) tested positive for E. coli in the first two samplings. The interior point (P2) inside the biofilter tested negative.'}
      </p>
    </motion.div>
  );
}