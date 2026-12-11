import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, ExternalLink, Navigation } from 'lucide-react';
import { PUNTOS } from '@/lib/monitoreoAtencoContent';

export default function MonitoreoPoints({ lang }) {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {PUNTOS.map((p, i) => (
        <motion.div key={p.id}
          initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="bg-white rounded-2xl border-2 border-emerald-100 hover:border-emerald-300 hover:shadow-lg transition-all p-5">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold text-sm"
              style={{ backgroundColor: p.color }}>
              {p.id}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-heading text-sm font-bold text-emerald-900 leading-tight">
                {lang === 'es' ? p.nombre : p.nombre_en}
              </h3>
              <span className={`inline-block text-[10px] font-bold uppercase tracking-wider mt-1 px-2 py-0.5 rounded-full ${
                p.tipo === 'exterior' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
              }`}>
                {p.tipo}
              </span>
            </div>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed mb-3">
            {lang === 'es' ? p.descripcion : p.descripcion_en}
          </p>
          <div className="space-y-1.5 mb-3">
            <div className="flex items-center gap-1.5">
              <Navigation className="w-3 h-3 text-emerald-500 flex-shrink-0" />
              <span className="text-[11px] font-mono text-gray-600">{p.lat}, {p.lng}</span>
            </div>
          </div>
          <div className="bg-gray-50 rounded-lg p-2 mb-3">
            <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-0.5">{lang === 'es' ? 'Rol' : 'Role'}</p>
            <p className="text-xs text-gray-700 font-medium">{p.rol}</p>
          </div>
          <a href={p.mapsUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-600 hover:text-cyan-800">
            <MapPin className="w-3 h-3" /> {lang === 'es' ? 'Ver en Google Maps' : 'View on Google Maps'}
            <ExternalLink className="w-3 h-3" />
          </a>
        </motion.div>
      ))}
    </div>
  );
}