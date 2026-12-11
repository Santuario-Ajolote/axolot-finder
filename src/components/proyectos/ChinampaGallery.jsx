import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLang } from '@/lib/LanguageContext';

export default function ChinampaGallery({ images, contain = false }) {
  const { lang } = useLang();
  const lng = lang === 'en' ? 'en' : 'es';
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (i) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prevImage = () => setLightboxIndex(i => (i === 0 ? images.length - 1 : i - 1));
  const nextImage = () => setLightboxIndex(i => (i === images.length - 1 ? 0 : i + 1));

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {images.map((img, i) => (
          <motion.button
            key={i}
            onClick={() => openLightbox(i)}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04 }}
            className={`group relative rounded-xl overflow-hidden bg-muted shadow-sm hover:shadow-lg transition-shadow ${contain ? 'aspect-[3/4]' : 'aspect-square'}`}
          >
            <img
              src={img.url}
              alt={img.caption?.[lng] || ''}
              className={`absolute inset-0 w-full h-full ${contain ? 'object-contain p-1' : 'object-cover'} group-hover:scale-105 transition-transform duration-500`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            {img.caption && (
              <span className="absolute bottom-0 left-0 right-0 text-white text-[10px] sm:text-xs font-medium px-2 py-1.5 text-left opacity-0 group-hover:opacity-100 transition-opacity">
                {img.caption[lng]}
              </span>
            )}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          >
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-2 sm:left-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-2 sm:right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            <motion.img
              key={lightboxIndex}
              src={images[lightboxIndex].url}
              alt={images[lightboxIndex].caption?.[lng] || ''}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[90vw] max-h-[80vh] object-contain rounded-lg"
            />
            {images[lightboxIndex].caption && (
              <p className="absolute bottom-4 left-0 right-0 text-center text-white text-sm font-medium px-4">
                {images[lightboxIndex].caption[lng]}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}