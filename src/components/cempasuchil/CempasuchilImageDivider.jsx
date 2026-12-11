import React from 'react';
import { motion } from 'framer-motion';

export default function CempasuchilImageDivider({ image, title, subtitle, position = 'left' }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative my-8 overflow-hidden rounded-2xl shadow-xl group"
    >
      {/* Imagen de fondo */}
      <div className="absolute inset-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      </div>

      {/* Decoración Día de Muertos — pétalos de cempasúchil */}
      <div className="absolute top-2 right-2 flex gap-1 opacity-60">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className="text-orange-400 text-xs"
            style={{ transform: `rotate(${i * 15}deg) translateY(${i % 2 ? -3 : 3}px)` }}
          >
            ✿
          </span>
        ))}
      </div>

      {/* Contenido */}
      <div className={`relative z-10 p-5 sm:p-8 ${position === 'right' ? 'text-right ml-auto' : ''}`} style={{ maxWidth: position === 'right' ? '60%' : '65%' }}>
        {title && (
          <h3 className="font-heading text-lg sm:text-xl font-bold text-white mb-1 drop-shadow-lg">
            {title}
          </h3>
        )}
        {subtitle && (
          <p className="text-white/80 text-xs sm:text-sm leading-relaxed drop-shadow">
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}