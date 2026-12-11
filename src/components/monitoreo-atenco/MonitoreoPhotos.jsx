import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, X, MapPin } from 'lucide-react';
import { FOTOGRAFIAS } from '@/lib/monitoreoAtencoContent';

export default function MonitoreoPhotos({ lang }) {
  const [lightbox, setLightbox] = useState(null);
  return (
    <div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {FOTOGRAFIAS.map((f, i) => (
          <motion.button key={i}
            initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            onClick={() => setLightbox(f)}
            className={`group relative overflow-hidden rounded-xl border-2 border-emerald-100 hover:border-emerald-400 hover:shadow-xl transition-all ${
              i === 0 ? 'col-span-2 lg:col-span-2' : ''
            }`}>
            <img src={f.url} alt={f.titulo}
              className={`w-full object-cover transition-transform group-hover:scale-105 ${i === 0 ? 'h-48 sm:h-64' : 'h-32 sm:h-40'}`}
              loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-3 text-left">
              <span className="inline-block text-[9px] font-bold uppercase tracking-wider text-white bg-black/40 px-1.5 py-0.5 rounded mb-1">
                {f.punto}
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-white leading-tight">
                {lang === 'es' ? f.titulo : f.titulo_en}
              </h4>
            </div>
            <div className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="w-3.5 h-3.5 text-white" />
            </div>
          </motion.button>
        ))}
      </div>
      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20">
            <X className="w-5 h-5 text-white" />
          </button>
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.url} alt={lightbox.titulo} className="w-full max-h-[70vh] object-contain rounded-lg" />
            <div className="mt-4 text-center">
              <h3 className="text-lg font-bold text-white mb-1">{lang === 'es' ? lightbox.titulo : lightbox.titulo_en}</h3>
              <p className="text-sm text-gray-300 max-w-2xl mx-auto">{lang === 'es' ? lightbox.descripcion : lightbox.descripcion_en}</p>
              <span className="inline-block mt-2 text-xs font-mono text-emerald-300 bg-emerald-900/50 px-2 py-1 rounded">
                <MapPin className="w-3 h-3 inline mr-1" />{lightbox.punto}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}