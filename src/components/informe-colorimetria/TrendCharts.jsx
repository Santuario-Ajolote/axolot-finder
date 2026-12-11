import React from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  Legend, BarChart, Bar, Cell,
} from 'recharts';
import { TrendingDown, Activity } from 'lucide-react';
import { PARAMETROS_COLORIMETRICOS, PARAMETROS_ELECTROQUIMICOS, EVENTOS, RESUMEN_DIFERENCIAS } from '@/lib/informeColorimetriaContent';

const EVENTO_LABELS = EVENTOS.map(e => e.etiqueta);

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
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-4 sm:p-5"
    >
      <div className="flex items-center gap-2 mb-3">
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
          <Tooltip
            contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #d1fae5' }}
            formatter={(v) => [v, '']}
          />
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

  const barColor = (pct) => {
    if (pct === 100) return '#059669';
    if (pct >= 67) return '#10b981';
    if (pct >= 33) return '#f59e0b';
    return '#d1d5db';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-4 sm:p-5"
    >
      <div className="flex items-center gap-2 mb-3">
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
          <Tooltip
            contentStyle={{ fontSize: 12, borderRadius: 8 }}
            formatter={(v, _k, p) => [`${v}%`, p?.payload?.full || '']}
          />
          <Bar dataKey="pct" radius={[4, 4, 0, 0]}>
            {data.map((entry, idx) => (
              <Cell key={idx} fill={barColor(entry.pct)} />
            ))}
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
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-4 sm:p-5"
    >
      <div className="flex items-center gap-2 mb-3">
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