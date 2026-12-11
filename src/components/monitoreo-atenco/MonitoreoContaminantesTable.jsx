import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { PARAMETROS_COLORIMETRICOS, EVENTOS } from '@/lib/informeColorimetriaContent';

// Determina si un parámetro fue detectado (algún valor != 0)
function isDetected(param) {
  const all = [...param.ext, ...param.int];
  return all.some(v => v > 0);
}

// Determina el nivel de severidad
function getSeverity(param) {
  const detected = isDetected(param);
  if (!detected) return 'none';
  const extMax = Math.max(...param.ext);
  const ratio = parseInt(param.ratio_ext_int.split('/')[0]);
  const total = parseInt(param.ratio_ext_int.split('/')[1]);
  if (ratio === total && extMax > 0) return 'critical';
  if (ratio >= total * 0.6) return 'high';
  if (ratio >= total * 0.3) return 'moderate';
  return 'low';
}

const SEVERITY_CONFIG = {
  critical: { label: 'Crítico', label_en: 'Critical', color: '#dc2626', bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-300' },
  high: { label: 'Alto', label_en: 'High', color: '#ea580c', bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-300' },
  moderate: { label: 'Moderado', label_en: 'Moderate', color: '#d97706', bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-300' },
  low: { label: 'Bajo', label_en: 'Low', color: '#65a30d', bg: 'bg-lime-100', text: 'text-lime-700', border: 'border-lime-300' },
  none: { label: 'No detectado', label_en: 'Not detected', color: '#6b7280', bg: 'bg-gray-100', text: 'text-gray-500', border: 'border-gray-300' },
};

export default function MonitoreoContaminantesTable({ lang }) {
  const isEs = lang === 'es';
  const detected = PARAMETROS_COLORIMETRICOS.filter(isDetected);
  const notDetected = PARAMETROS_COLORIMETRICOS.filter(p => !isDetected(p));

  return (
    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 p-4 sm:p-6">

      {/* Resumen de hallazgos */}
      <div className="mb-4 grid sm:grid-cols-2 gap-3">
        <div className="bg-red-50 border border-red-200 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-red-600" />
            <h5 className="text-xs font-bold text-red-800 uppercase tracking-wider">
              {isEs ? 'Contaminantes Detectados' : 'Detected Contaminants'}
            </h5>
            <span className="ml-auto text-lg font-bold text-red-700">{detected.length}</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {detected.map(p => (
              <span key={p.key} className="inline-block text-[10px] font-medium text-red-700 bg-red-100 border border-red-200 px-1.5 py-0.5 rounded">
                {p.label}
              </span>
            ))}
          </div>
        </div>
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <h5 className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
              {isEs ? 'No Detectados' : 'Not Detected'}
            </h5>
            <span className="ml-auto text-lg font-bold text-emerald-700">{notDetected.length}</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {notDetected.map(p => (
              <span key={p.key} className="inline-block text-[10px] font-medium text-emerald-700 bg-emerald-100 border border-emerald-200 px-1.5 py-0.5 rounded">
                {p.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <p className="text-xs text-muted-foreground mb-3">
        {isEs
          ? 'Valores de tamizaje colorimétrico para los 16 parámetros analizados. Rojo = Exterior, Verde = Interior. El estado indica si el contaminante fue detectado en al menos un muestreo.'
          : 'Colorimetric screening values for all 16 analyzed parameters. Red = Exterior, Green = Interior. Status indicates if the contaminant was detected in at least one sampling.'}
      </p>

      <div className="overflow-x-auto print:overflow-visible">
        <table className="w-full text-[10px] sm:text-xs border border-emerald-100 rounded-lg overflow-hidden">
          <thead className="bg-emerald-50 print:bg-emerald-50">
            <tr>
              <th className="px-2 py-2 text-left font-bold text-emerald-800 sticky left-0 bg-emerald-50 z-10 print:bg-emerald-50">
                {isEs ? 'Parámetro' : 'Parameter'}
              </th>
              <th className="px-2 py-2 text-center font-bold text-emerald-800">{isEs ? 'Unidad' : 'Unit'}</th>
              {EVENTOS.map(ev => (
                <th key={ev.id} className="px-1.5 py-2 text-center font-bold text-emerald-800 whitespace-nowrap">
                  {ev.etiqueta}
                </th>
              ))}
              <th className="px-2 py-2 text-center font-bold text-emerald-800 bg-amber-50 print:bg-amber-50">
                {isEs ? 'Ext>Int' : 'Ext>Int'}
              </th>
              <th className="px-2 py-2 text-center font-bold text-emerald-800">
                {isEs ? 'Estado' : 'Status'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {PARAMETROS_COLORIMETRICOS.map((p, idx) => {
              const sev = getSeverity(p);
              const sevCfg = SEVERITY_CONFIG[sev];
              const detected = isDetected(p);
              return (
                <tr key={p.key} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                  <td className="px-2 py-2 font-medium text-gray-800 sticky left-0 bg-inherit z-10 whitespace-nowrap">
                    {p.label}
                  </td>
                  <td className="px-2 py-2 text-center text-gray-500">{p.unidad || '—'}</td>
                  {p.ext.map((extVal, i) => (
                    <td key={i} className="px-1.5 py-2 text-center">
                      <div className="flex flex-col items-center gap-0.5">
                        <span className={`font-semibold ${extVal > 0 ? 'text-red-700' : 'text-gray-300'}`}>{extVal}</span>
                        <span className={`text-emerald-700 ${p.int[i] === 0 ? 'opacity-30' : ''}`}>{p.int[i]}</span>
                      </div>
                    </td>
                  ))}
                  <td className="px-2 py-2 text-center">
                    <span className={`inline-block px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      p.ratio_ext_int.split('/')[0] === p.ratio_ext_int.split('/')[1]
                        ? 'bg-red-100 text-red-700'
                        : parseInt(p.ratio_ext_int.split('/')[0]) >= 6
                          ? 'bg-amber-100 text-amber-700'
                          : parseInt(p.ratio_ext_int.split('/')[0]) >= 3
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-emerald-100 text-emerald-700'
                    }`}>
                      {p.ratio_ext_int}
                    </span>
                  </td>
                  <td className="px-2 py-2 text-center">
                    {detected ? (
                      <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-bold ${sevCfg.bg} ${sevCfg.text} border ${sevCfg.border}`}>
                        <AlertTriangle className="w-2.5 h-2.5" />
                        {isEs ? sevCfg.label : sevCfg.label_en}
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-gray-100 text-gray-500 border border-gray-300">
                        <XCircle className="w-2.5 h-2.5" />
                        {isEs ? 'No detectado' : 'Not detected'}
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full bg-red-100 border border-red-300" />
          <span className="text-[10px] text-gray-600">{isEs ? 'Exterior (aguas arriba)' : 'Exterior (upstream)'}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full bg-emerald-100 border border-emerald-300" />
          <span className="text-[10px] text-gray-600">{isEs ? 'Interior (biofiltro)' : 'Interior (biofilter)'}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full bg-red-200 border border-red-400" />
          <span className="text-[10px] text-gray-600">{isEs ? 'Crítico: Ext>Int todos los eventos' : 'Critical: Ext>Int all events'}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-full bg-gray-200 border border-gray-400" />
          <span className="text-[10px] text-gray-600">{isEs ? 'No detectado en ningún muestreo' : 'Not detected in any sampling'}</span>
        </div>
      </div>
    </motion.div>
  );
}