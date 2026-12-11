import React from 'react';
import { motion } from 'framer-motion';
import { Table2 } from 'lucide-react';
import { PARAMETROS_COLORIMETRICOS, PARAMETROS_ELECTROQUIMICOS, EVENTOS, RESUMEN_DIFERENCIAS } from '@/lib/informeColorimetriaContent';

export function TablaEventos() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden"
    >
      <div className="bg-emerald-50 px-5 py-3 border-b border-emerald-100 flex items-center gap-2">
        <Table2 className="w-4 h-4 text-emerald-600" />
        <h4 className="font-heading text-sm sm:text-base font-bold text-emerald-900">Eventos de muestreo (2024–2026)</h4>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-sm">
          <thead className="bg-emerald-50/50">
            <tr>
              <th className="px-3 py-2 text-left font-bold text-emerald-800">Evento</th>
              <th className="px-3 py-2 text-left font-bold text-emerald-800">Fecha</th>
              <th className="px-3 py-2 text-left font-bold text-emerald-800">Temporada</th>
              <th className="px-3 py-2 text-left font-bold text-emerald-800">Nota</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-50">
            {EVENTOS.map((ev) => (
              <tr key={ev.id} className="hover:bg-emerald-50/30">
                <td className="px-3 py-2 font-bold text-emerald-700">{ev.etiqueta}</td>
                <td className="px-3 py-2 text-gray-700">{ev.fecha}</td>
                <td className="px-3 py-2">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    ev.temporada === 'lluvia' ? 'bg-cyan-100 text-cyan-700' : 'bg-amber-100 text-amber-700'
                  }`}>
                    {ev.temporada === 'lluvia' ? 'Lluvia' : 'Sequía'}
                  </span>
                </td>
                <td className="px-3 py-2 text-gray-600">{ev.nota || '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

export function TablaResumenDiferencias() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden"
    >
      <div className="bg-emerald-50 px-5 py-3 border-b border-emerald-100">
        <h4 className="font-heading text-sm sm:text-base font-bold text-emerald-900">Diferencia Exterior &gt; Interior por parámetro</h4>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-sm">
          <thead className="bg-emerald-50/50">
            <tr>
              <th className="px-3 py-2 text-left font-bold text-emerald-800">Parámetro</th>
              <th className="px-3 py-2 text-center font-bold text-emerald-800">Ext &gt; Int</th>
              <th className="px-3 py-2 text-left font-bold text-emerald-800">% eventos</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-50">
            {RESUMEN_DIFERENCIAS.map((r) => (
              <tr key={r.param} className="hover:bg-emerald-50/30">
                <td className="px-3 py-2 text-gray-700">{r.param}</td>
                <td className="px-3 py-2 text-center font-bold text-emerald-700">{r.ratio}</td>
                <td className="px-3 py-2">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-emerald-100 rounded-full overflow-hidden min-w-[60px]">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${r.pct}%`,
                          backgroundColor: r.pct === 100 ? '#059669' : r.pct >= 67 ? '#10b981' : r.pct >= 33 ? '#f59e0b' : '#d1d5db',
                        }}
                      />
                    </div>
                    <span className="text-[10px] text-muted-foreground w-8">{r.pct}%</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

export function TablaParametrosColorimetricos() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden"
    >
      <div className="bg-emerald-50 px-5 py-3 border-b border-emerald-100">
        <h4 className="font-heading text-sm sm:text-base font-bold text-emerald-900">16 parámetros colorimétricos</h4>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-sm">
          <thead className="bg-emerald-50/50">
            <tr>
              <th className="px-3 py-2 text-left font-bold text-emerald-800">Parámetro</th>
              <th className="px-3 py-2 text-left font-bold text-emerald-800">Unidad</th>
              <th className="px-3 py-2 text-center font-bold text-emerald-800">Ext &gt; Int</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-50">
            {PARAMETROS_COLORIMETRICOS.map((p) => (
              <tr key={p.key} className="hover:bg-emerald-50/30">
                <td className="px-3 py-2 text-gray-700">{p.label}</td>
                <td className="px-3 py-2 text-gray-500">{p.unidad || '—'}</td>
                <td className="px-3 py-2 text-center font-bold text-emerald-700">{p.ratio_ext_int}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

export function TablaElectroquimicos() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden"
    >
      <div className="bg-emerald-50 px-5 py-3 border-b border-emerald-100">
        <h4 className="font-heading text-sm sm:text-base font-bold text-emerald-900">Parámetros electroquímicos</h4>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs sm:text-sm">
          <thead className="bg-emerald-50/50">
            <tr>
              <th className="px-3 py-2 text-left font-bold text-emerald-800">Parámetro</th>
              <th className="px-3 py-2 text-left font-bold text-emerald-800">Unidad</th>
              <th className="px-3 py-2 text-center font-bold text-emerald-800">Ext &gt; Int</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-emerald-50">
            {PARAMETROS_ELECTROQUIMICOS.map((p) => (
              <tr key={p.key} className="hover:bg-emerald-50/30">
                <td className="px-3 py-2 text-gray-700">{p.label}</td>
                <td className="px-3 py-2 text-gray-500">{p.unidad}</td>
                <td className="px-3 py-2 text-center font-bold text-emerald-700">{p.ratio_ext_int}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}