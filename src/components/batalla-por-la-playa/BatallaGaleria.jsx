import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALERIA } from '@/lib/batallaPlayaContent';

const CATEGORIAS = [
  { id: 'todas', label: { es: 'Todas', en: 'All' } },
  { id: 'la-playa', label: { es: 'La Playa', en: 'The Beach' } },
  { id: 'la-comunidad', label: { es: 'La Comunidad', en: 'The Community' } },
  { id: 'surf', label: { es: 'Surf', en: 'Surf' } },
  { id: 'la-lucha', label: { es: 'La Lucha', en: 'The Struggle' } },
  { id: 'restauracion', label: { es: 'Restauración', en: 'Restoration' } },
];

export default function BatallaGaleria({ lang }) {
  const isEs = lang === 'es';
  const [filtro, setFiltro] = useState('todas');
  const [lightbox, setLightbox] = useState(null);

  const fotos = filtro === 'todas' ? GALERIA : GALERIA.filter(f => f.categoria === filtro);

  return (
    <section id="galeria" className="py-12 sm:py-16 bg-gray-50 scroll-mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-6">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-900 mb-3">
            {isEs ? 'Galería' : 'Gallery'}
          </h2>
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {CATEGORIAS.map(cat => (
            <button
              key={cat.id}
              onClick={() => setFiltro(cat.id)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${filtro === cat.id ? 'bg-emerald-600 text-white' : 'bg-white text-emerald-700 border border-emerald-200 hover:bg-emerald-50'}`}
            >
              {isEs ? cat.label.es : cat.label.en}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {fotos.map((foto, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              onClick={() => setLightbox(i)}
              className="relative aspect-square rounded-lg overflow-hidden shadow-md group"
            >
              <img src={foto.src} alt={foto.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
            </motion.button>
          ))}
        </div>

        {/* Lightbox */}
        {lightbox !== null && (
          <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
            <button className="absolute top-4 right-4 text-white p-2" onClick={() => setLightbox(null)}><X className="w-6 h-6" /></button>
            <button className="absolute left-4 text-white p-2" onClick={(e) => { e.stopPropagation(); setLightbox(lightbox > 0 ? lightbox - 1 : fotos.length - 1); }}><ChevronLeft className="w-8 h-8" /></button>
            <img src={fotos[lightbox].src} alt={fotos[lightbox].alt} className="max-w-full max-h-[80vh] object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
            <button className="absolute right-4 text-white p-2" onClick={(e) => { e.stopPropagation(); setLightbox(lightbox < fotos.length - 1 ? lightbox + 1 : 0); }}><ChevronRight className="w-8 h-8" /></button>
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-xs text-center max-w-md">{fotos[lightbox].alt}</p>
          </div>
        )}
      </div>
    </section>
  );
}